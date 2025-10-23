# Test Documentation

## Overview

This document describes the comprehensive unit test suite for the MovieExplorer application. The tests are written using Jest and React Testing Library, following best practices for component testing.

## Test Structure

```
├── __mocks__/
│   └── fileMock.js                    # Mock for static assets
├── components/__tests__/
│   ├── MovieCard.test.tsx             # Tests for MovieCard component
│   ├── MovieList.test.tsx             # Tests for MovieList component
│   ├── Navigation.test.tsx            # Tests for Navigation component
│   ├── SearchBar.test.tsx             # Tests for SearchBar component
│   └── SocialLoginButton.test.tsx     # Tests for SocialLoginButton component
├── pages/__tests__/
│   ├── LoginPage.test.tsx             # Tests for LoginPage
│   └── RegisterPage.test.tsx          # Tests for RegisterPage
├── hooks/__tests__/
│   ├── useForm.test.ts                # Tests for useForm hook
│   └── useLocalStorage.test.ts        # Tests for useLocalStorage hook
├── utils/__tests__/
│   └── storage.test.ts                # Tests for storage utilities
├── test-setup.ts                      # Global test configuration
├── test-utils.tsx                     # Custom render function with providers
└── jest.config.js                     # Jest configuration
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in watch mode
```bash
npm run test:watch
```

### Run tests with coverage
```bash
npm run test:coverage
```

### Run tests in CI environment
```bash
npm run test:ci
```

## Test Coverage

The test suite aims for the following coverage thresholds:
- **Branches**: 70%
- **Functions**: 70%
- **Lines**: 70%
- **Statements**: 70%

### Coverage includes:
- Component rendering and props
- User interactions (clicks, form inputs, etc.)
- Context integration (Auth, Theme, Language)
- Hook behavior and state management
- Form validation and error handling
- Conditional rendering
- Accessibility features

## Key Testing Patterns

### 1. Component Tests

Components are tested using the custom `render` function from `test-utils.tsx` which provides all necessary context providers:

```typescript
import { render, screen, fireEvent } from '../../test-utils';

it('renders component correctly', () => {
  render(<MyComponent />);
  expect(screen.getByText('Expected Text')).toBeInTheDocument();
});
```

### 2. Context Integration

Tests can override context values to simulate different states:

```typescript
render(<MyComponent />, {
  authValue: { user: mockUser },
  themeValue: { theme: 'dark' },
  languageValue: { language: 'id' },
});
```

### 3. Hook Tests

Hooks are tested using `renderHook` from React Testing Library:

```typescript
import { renderHook, act } from '@testing-library/react';

it('updates state correctly', () => {
  const { result } = renderHook(() => useMyHook());
  
  act(() => {
    result.current.updateValue('new value');
  });
  
  expect(result.current.value).toBe('new value');
});
```

### 4. Async Operations

Async operations use `waitFor` to handle asynchronous state updates:

```typescript
await waitFor(() => {
  expect(mockFunction).toHaveBeenCalled();
});
```

### 5. Timer Mocks

Components with debouncing or delays use fake timers:

```typescript
beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});

it('debounces input', () => {
  // ... perform actions
  jest.advanceTimersByTime(500);
  // ... verify results
});
```

## Test Categories

### Component Tests

#### MovieCard.test.tsx
- ✓ Renders movie information correctly
- ✓ Displays poster image with correct src
- ✓ Calls onClick when card is clicked
- ✓ Toggles favorite when heart button is clicked
- ✓ Shows filled heart icon when movie is favorited
- ✓ Handles missing poster_path gracefully
- ✓ Displays "N/A" for missing release year
- ✓ Formats vote average to one decimal place

#### MovieList.test.tsx
- ✓ Renders all movies in the list
- ✓ Renders empty state when no movies provided
- ✓ Passes onClick handler to MovieCard components
- ✓ Renders correct number of movie cards
- ✓ Handles single movie correctly
- ✓ Maintains proper grid layout structure

#### Navigation.test.tsx
- ✓ Renders logo and brand name
- ✓ Renders all navigation items
- ✓ Highlights current page
- ✓ Calls onNavigate when navigation item is clicked
- ✓ Renders user information
- ✓ Calls logout when logout button is clicked
- ✓ Toggles theme when theme button is clicked
- ✓ Changes language when language button is clicked
- ✓ Opens mobile menu when menu button is clicked
- ✓ Closes mobile menu after navigation
- ✓ Displays correct theme icon based on current theme
- ✓ Renders language in uppercase

#### SearchBar.test.tsx
- ✓ Renders search input with placeholder
- ✓ Updates input value when user types
- ✓ Calls onSearch with debounced value after typing
- ✓ Debounces multiple rapid changes
- ✓ Clears search when clear button is clicked
- ✓ Only shows clear button when input has value
- ✓ Renders search icon
- ✓ Handles empty string search
- ✓ Trims whitespace from search query

#### SocialLoginButton.test.tsx
- ✓ Renders Google button with correct styling
- ✓ Renders Facebook button with correct styling
- ✓ Calls onClick when button is clicked
- ✓ Shows loading state when isLoading is true
- ✓ Disables button when disabled prop is true
- ✓ Does not call onClick when button is disabled
- ✓ Does not call onClick when button is loading
- ✓ Applies correct hover styles for Google button
- ✓ Applies correct hover styles for Facebook button
- ✓ Shows correct icon for each provider
- ✓ Handles rapid clicks gracefully
- ✓ Maintains button accessibility

### Page Tests

#### LoginPage.test.tsx
- ✓ Renders login form with all fields
- ✓ Renders social login buttons
- ✓ Renders link to registration page
- ✓ Calls onSwitchToRegister when register link is clicked
- ✓ Validates email format
- ✓ Validates required fields
- ✓ Submits form with valid credentials
- ✓ Calls loginWithGoogle when Google button is clicked
- ✓ Calls loginWithFacebook when Facebook button is clicked
- ✓ Displays error message on login failure
- ✓ Disables submit button while loading
- ✓ Shows password field as password type
- ✓ Renders app branding

#### RegisterPage.test.tsx
- ✓ Renders registration form with all fields
- ✓ Renders social login buttons
- ✓ Renders link to login page
- ✓ Calls onSwitchToLogin when login link is clicked
- ✓ Validates required fields
- ✓ Validates email format
- ✓ Validates password length
- ✓ Validates password confirmation match
- ✓ Submits form with valid data
- ✓ Calls loginWithGoogle when Google button is clicked
- ✓ Calls loginWithFacebook when Facebook button is clicked
- ✓ Displays error message on registration failure
- ✓ Disables submit button while loading

### Hook Tests

#### useForm.test.ts
- ✓ Initializes with provided values
- ✓ Updates values when handleChange is called
- ✓ Marks field as touched when handleBlur is called
- ✓ Validates fields using provided validate function
- ✓ Clears error when field becomes valid
- ✓ Validates on submit
- ✓ Calls onSubmit when form is valid
- ✓ Prevents default form submission
- ✓ Resets form to initial values
- ✓ Sets errors programmatically
- ✓ Sets touched fields programmatically
- ✓ Handles multiple field updates

#### useLocalStorage.test.ts
- ✓ Initializes with default value when no stored value exists
- ✓ Initializes with stored value when it exists
- ✓ Updates localStorage when value changes
- ✓ Handles complex objects
- ✓ Handles arrays
- ✓ Handles function updater
- ✓ Handles null value
- ✓ Handles invalid JSON in localStorage gracefully
- ✓ Persists across hook re-renders
- ✓ Uses different keys for different instances

### Utility Tests

#### storage.test.ts
- ✓ Saves string values to localStorage
- ✓ Saves object values to localStorage
- ✓ Saves array values to localStorage
- ✓ Saves null values to localStorage
- ✓ Loads string values from localStorage
- ✓ Loads object values from localStorage
- ✓ Loads array values from localStorage
- ✓ Returns null for non-existent keys
- ✓ Returns default value when key does not exist
- ✓ Handles invalid JSON gracefully
- ✓ Removes item from localStorage
- ✓ Clears all items from localStorage
- ✓ Handles save and load cycle correctly
- ✓ Handles multiple keys independently

## Mocking Strategy

### Context Mocks
All context providers are mocked in `test-utils.tsx` with default values that can be overridden per test.

### Hook Mocks
Custom hooks like `useAnalytics`, `useFavorites`, and `useTMDB` are mocked in individual test files using `jest.mock()`.

### localStorage Mock
A complete localStorage mock is provided in `test-setup.ts` that simulates browser storage behavior.

### Window APIs
Browser APIs like `matchMedia` and `IntersectionObserver` are mocked in `test-setup.ts`.

## Best Practices

1. **Arrange-Act-Assert Pattern**: Tests follow the AAA pattern for clarity
2. **Descriptive Test Names**: Test descriptions clearly state what is being tested
3. **Isolation**: Each test is independent and doesn't rely on other tests
4. **Clean Up**: `beforeEach` and `afterEach` hooks ensure clean state
5. **Accessibility**: Tests use accessible queries (getByRole, getByLabelText)
6. **User-Centric**: Tests simulate real user interactions
7. **Coverage**: Critical paths and edge cases are thoroughly tested

## Continuous Integration

The test suite is designed to run in CI environments with:
- Parallel test execution
- Coverage reporting
- Fast feedback on failures
- Deterministic results

## Future Enhancements

Potential areas for test expansion:
- Integration tests for complete user flows
- E2E tests using Playwright or Cypress
- Visual regression testing
- Performance testing
- API integration tests with MSW (Mock Service Worker)
- Accessibility testing with jest-axe

## Troubleshooting

### Common Issues

**Tests fail with "Cannot find module" errors**
- Ensure all dependencies are installed: `npm install`
- Check that module name mappings in `jest.config.js` are correct

**Tests timeout**
- Check for missing `await` on async operations
- Ensure fake timers are properly advanced
- Increase timeout for specific tests if needed

**Coverage not meeting thresholds**
- Run `npm run test:coverage` to see detailed coverage report
- Identify uncovered branches and add tests
- Consider if certain code paths are actually reachable

**Snapshots failing**
- Review snapshot changes carefully
- Update snapshots if changes are intentional: `jest -u`
- Never blindly update snapshots without reviewing

## Contributing

When adding new components or features:
1. Write tests alongside your code
2. Aim for high coverage of critical functionality
3. Include edge cases and error scenarios
4. Follow existing test patterns and conventions
5. Update this documentation if adding new test categories
