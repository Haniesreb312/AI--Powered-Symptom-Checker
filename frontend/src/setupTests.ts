import '@testing-library/jest-dom';

// Jest globals for TypeScript (basic declarations)
declare global {
   namespace NodeJS {
      interface Global {
         TextEncoder: any;
         TextDecoder: any;
      }
   }
}

// Mock window.matchMedia for tests
Object.defineProperty(window, 'matchMedia', {
   writable: true,
   value: jest.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: jest.fn(), // deprecated
      removeListener: jest.fn(), // deprecated
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
   })),
});

// Mock IntersectionObserver
(global as any).IntersectionObserver = jest.fn().mockImplementation(() => ({
   observe: jest.fn(),
   unobserve: jest.fn(),
   disconnect: jest.fn(),
}));

// Mock ResizeObserver
(global as any).ResizeObserver = jest.fn().mockImplementation(() => ({
   observe: jest.fn(),
   unobserve: jest.fn(),
   disconnect: jest.fn(),
}));

// Medical AI test environment setup
const originalError = console.error;
console.error = (...args: any[]) => {
   if (typeof args[0] === 'string' && args[0].includes('Warning: ReactDOM.render is deprecated')) {
      return;
   }
   originalError.call(console, ...args);
};
