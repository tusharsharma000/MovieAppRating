import { useState, useCallback, ChangeEvent } from 'react';

interface ValidationRules {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  custom?: (value: string) => boolean;
}

interface FieldConfig {
  initialValue: string;
  validation?: ValidationRules;
}

interface FieldState {
  value: string;
  error: string;
  touched: boolean;
}

export const useForm = <T extends Record<string, FieldConfig>>(config: T) => {
  type FieldNames = keyof T;
  
  const [fields, setFields] = useState<Record<FieldNames, FieldState>>(() => {
    const initialFields = {} as Record<FieldNames, FieldState>;
    Object.keys(config).forEach((key) => {
      initialFields[key as FieldNames] = {
        value: config[key].initialValue,
        error: '',
        touched: false,
      };
    });
    return initialFields;
  });

  const validateField = useCallback((name: FieldNames, value: string): string => {
    const rules = config[name].validation;
    if (!rules) return '';

    if (rules.required && !value.trim()) {
      return 'This field is required';
    }

    if (rules.minLength && value.length < rules.minLength) {
      return `Minimum length is ${rules.minLength} characters`;
    }

    if (rules.maxLength && value.length > rules.maxLength) {
      return `Maximum length is ${rules.maxLength} characters`;
    }

    if (rules.pattern && !rules.pattern.test(value)) {
      return 'Invalid format';
    }

    if (rules.custom && !rules.custom(value)) {
      return 'Invalid value';
    }

    return '';
  }, [config]);

  const handleChange = useCallback((name: FieldNames) => (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const value = e.target.value;
    setFields((prev) => ({
      ...prev,
      [name]: {
        ...prev[name],
        value,
        error: prev[name].touched ? validateField(name, value) : '',
      },
    }));
  }, [validateField]);

  const handleBlur = useCallback((name: FieldNames) => () => {
    setFields((prev) => ({
      ...prev,
      [name]: {
        ...prev[name],
        touched: true,
        error: validateField(name, prev[name].value),
      },
    }));
  }, [validateField]);

  const setValue = useCallback((name: FieldNames, value: string) => {
    setFields((prev) => ({
      ...prev,
      [name]: {
        ...prev[name],
        value,
      },
    }));
  }, []);

  const validate = useCallback((): boolean => {
    let isValid = true;
    const newFields = { ...fields };

    Object.keys(config).forEach((key) => {
      const name = key as FieldNames;
      const error = validateField(name, fields[name].value);
      newFields[name] = {
        ...newFields[name],
        touched: true,
        error,
      };
      if (error) isValid = false;
    });

    setFields(newFields);
    return isValid;
  }, [config, fields, validateField]);

  const reset = useCallback(() => {
    const resetFields = {} as Record<FieldNames, FieldState>;
    Object.keys(config).forEach((key) => {
      resetFields[key as FieldNames] = {
        value: config[key].initialValue,
        error: '',
        touched: false,
      };
    });
    setFields(resetFields);
  }, [config]);

  const getValues = useCallback(() => {
    const values = {} as Record<FieldNames, string>;
    Object.keys(fields).forEach((key) => {
      values[key as FieldNames] = fields[key as FieldNames].value;
    });
    return values;
  }, [fields]);

  return {
    fields,
    handleChange,
    handleBlur,
    setValue,
    validate,
    reset,
    getValues,
  };
};
