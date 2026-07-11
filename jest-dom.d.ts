// Makes TypeScript aware of jest-dom's custom matchers (toBeRequired,
// toBeInTheDocument, etc.) during `tsc --noEmit`. Jest already loads
// @testing-library/jest-dom at runtime via jest.setup.js — this file exists
// purely so the *type checker* (a separate, static pass) knows about them
// too, since it never executes jest.setup.js.
import "@testing-library/jest-dom";
