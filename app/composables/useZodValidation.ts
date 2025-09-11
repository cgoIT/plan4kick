import type { ZodError, ZodNumber, ZodSchema, ZodString, ZodTypeAny } from 'zod';
import { z } from 'zod';

type SchemaConfig = {
  type: 'string' | 'number';
  required?: boolean | string;
  minLength?: { value: number; msg?: string };
  maxLength?: { value: number; msg?: string };
  min?: { value: number; msg?: string };
  max?: { value: number; msg?: string };
};

export type SchemaObjectConfig = {
  [key: string]: SchemaConfig;
};

function isSchemaConfig(schema: ZodSchema | SchemaObjectConfig): schema is SchemaObjectConfig {
  return Object.values(schema).some(param => param != null && 'type' in param
    && (param.type === 'number' || param.type === 'string'));
}

function isNumberType(schema: ZodTypeAny): schema is ZodNumber {
  return schema._def.typeName === 'ZodNumber';
}

function isStringType(schema: ZodTypeAny): schema is ZodString {
  return schema._def.typeName === 'ZodString';
}

// Utility function to create a single field schema based on SchemaConfig
function createZodField(config: SchemaConfig): ZodTypeAny {
  let schema: ZodTypeAny;

  // Handle 'string' type
  if (config.type === 'string') {
    schema = z.string();

    if (isStringType(schema) && config.minLength) {
      schema = schema.min(config.minLength.value, config.minLength.msg);
    }

    if (isStringType(schema) && config.maxLength) {
      schema = schema.max(config.maxLength.value, config.maxLength.msg);
    }
  }
  // Handle 'number' type
  else if (config.type === 'number') {
    schema = z.number();

    if (isNumberType(schema) && config.min) {
      schema = schema.min(config.min.value, config.min.msg);
    }

    if (isNumberType(schema) && config.max) {
      schema = schema.max(config.max.value, config.max.msg);
    }
  }
  else {
    throw new Error(`Unsupported type: ${config.type}`);
  }

  // Handle required or optional fields
  if (config.required === false) {
    schema = schema.optional();
  }
  else if (typeof config.required === 'string') {
    schema = schema.refine(val => val != null && val !== '', {
      message: config.required,
    });
  }

  return schema;
}

// Main function to create Zod schema for the whole object
export function createZodSchema(config: SchemaObjectConfig): ZodSchema {
  const shape: Record<string, ZodTypeAny> = {};

  // Loop through each key and build field schemas
  for (const key in config) {
    if (config[key] != null) {
      shape[key] = createZodField(config[key]);
    }
  }

  // Return Zod schema for the object
  return z.object(shape);
}

export const useZodValidation = <T>(schemaOrConfig: ZodTypeAny | SchemaObjectConfig) => {
  const fieldErrors = ref<Record<string, string>>({});
  const globalError = ref<string[]>([]);
  const isValid = ref(false);

  const schema = isSchemaConfig(schemaOrConfig) ? createZodSchema(schemaOrConfig) : schemaOrConfig;

  function validate(data: T): {
    parsedValue: T;
    valid: boolean;
  } {
    const result = schema.safeParse(data);
    fieldErrors.value = {};
    const globalErrorSet = new Set<string>();
    isValid.value = result.success;

    if (!result.success) {
      const err: ZodError = result.error;

      err.issues.forEach((issue) => {
        globalErrorSet.add(issue.message);
        if (issue.path.length > 0) {
          const pathKey = issue.path.join('.');
          fieldErrors.value[pathKey] = issue.message;
        }
      });
    }

    globalError.value = Array.from(globalErrorSet);

    return {
      parsedValue: result.data,
      valid: isValid.value,
    };
  }

  return {
    validate,
    fieldErrors,
    globalError,
    isValid,
  };
};
