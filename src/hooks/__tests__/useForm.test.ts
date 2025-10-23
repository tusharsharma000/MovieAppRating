import { renderHook, act } from '@testing-library/react';
import { useForm } from '../useForm';

describe('useForm', () => {
  it('initializes with provided values', () => {
    const initialValues = { email: 'test@example.com', password: 'password123' };
    const { result } = renderHook(() => useForm(initialValues));

    expect(result.current.values).toEqual(initialValues);
    expect(result.current.errors).toEqual({});
    expect(result.current.touched).toEqual({});
  });

  it('updates values when handleChange is called', () => {
    const { result } = renderHook(() => useForm({ email: '' }));

    act(() => {
      result.current.handleChange({
        target: { name: 'email', value: 'new@example.com' },
      } as any);
    });

    expect(result.current.values.email).toBe('new@example.com');
  });

  it('marks field as touched when handleBlur is called', () => {
    const { result } = renderHook(() => useForm({ email: '' }));

    act(() => {
      result.current.handleBlur({
        target: { name: 'email' },
      } as any);
    });

    expect(result.current.touched.email).toBe(true);
  });

  it('validates fields using provided validate function', () => {
    const validate = (values: any) => {
      const errors: any = {};
      if (!values.email) {
        errors.email = 'Email is required';
      }
      return errors;
    };

    const { result } = renderHook(() => useForm({ email: '' }, validate));

    act(() => {
      result.current.handleBlur({ target: { name: 'email' } } as any);
    });

    expect(result.current.errors.email).toBe('Email is required');
  });

  it('clears error when field becomes valid', () => {
    const validate = (values: any) => {
      const errors: any = {};
      if (!values.email) {
        errors.email = 'Email is required';
      }
      return errors;
    };

    const { result } = renderHook(() => useForm({ email: '' }, validate));

    act(() => {
      result.current.handleBlur({ target: { name: 'email' } } as any);
    });

    expect(result.current.errors.email).toBe('Email is required');

    act(() => {
      result.current.handleChange({
        target: { name: 'email', value: 'test@example.com' },
      } as any);
    });

    expect(result.current.errors.email).toBeUndefined();
  });

  it('validates on submit', () => {
    const validate = (values: any) => {
      const errors: any = {};
      if (!values.email) {
        errors.email = 'Email is required';
      }
      if (!values.password) {
        errors.password = 'Password is required';
      }
      return errors;
    };

    const onSubmit = jest.fn();
    const { result } = renderHook(() =>
      useForm({ email: '', password: '' }, validate, onSubmit)
    );

    act(() => {
      result.current.handleSubmit({ preventDefault: jest.fn() } as any);
    });

    expect(onSubmit).not.toHaveBeenCalled();
    expect(result.current.errors.email).toBe('Email is required');
    expect(result.current.errors.password).toBe('Password is required');
  });

  it('calls onSubmit when form is valid', () => {
    const validate = (values: any) => {
      const errors: any = {};
      if (!values.email) {
        errors.email = 'Email is required';
      }
      return errors;
    };

    const onSubmit = jest.fn();
    const { result } = renderHook(() =>
      useForm({ email: 'test@example.com' }, validate, onSubmit)
    );

    act(() => {
      result.current.handleSubmit({ preventDefault: jest.fn() } as any);
    });

    expect(onSubmit).toHaveBeenCalledWith({ email: 'test@example.com' });
  });

  it('prevents default form submission', () => {
    const preventDefault = jest.fn();
    const { result } = renderHook(() => useForm({ email: '' }));

    act(() => {
      result.current.handleSubmit({ preventDefault } as any);
    });

    expect(preventDefault).toHaveBeenCalled();
  });

  it('resets form to initial values', () => {
    const initialValues = { email: 'initial@example.com', password: 'initial' };
    const { result } = renderHook(() => useForm(initialValues));

    act(() => {
      result.current.handleChange({
        target: { name: 'email', value: 'changed@example.com' },
      } as any);
    });

    act(() => {
      result.current.resetForm();
    });

    expect(result.current.values).toEqual(initialValues);
    expect(result.current.errors).toEqual({});
    expect(result.current.touched).toEqual({});
  });

  it('sets errors programmatically', () => {
    const { result } = renderHook(() => useForm({ email: '' }));

    act(() => {
      result.current.setErrors({ email: 'Custom error' });
    });

    expect(result.current.errors.email).toBe('Custom error');
  });

  it('sets touched fields programmatically', () => {
    const { result } = renderHook(() => useForm({ email: '', password: '' }));

    act(() => {
      result.current.setTouched({ email: true, password: true });
    });

    expect(result.current.touched.email).toBe(true);
    expect(result.current.touched.password).toBe(true);
  });

  it('handles multiple field updates', () => {
    const { result } = renderHook(() =>
      useForm({ email: '', password: '', name: '' })
    );

    act(() => {
      result.current.handleChange({
        target: { name: 'email', value: 'test@example.com' },
      } as any);
    });

    act(() => {
      result.current.handleChange({
        target: { name: 'password', value: 'password123' },
      } as any);
    });

    act(() => {
      result.current.handleChange({
        target: { name: 'name', value: 'John Doe' },
      } as any);
    });

    expect(result.current.values).toEqual({
      email: 'test@example.com',
      password: 'password123',
      name: 'John Doe',
    });
  });
});
