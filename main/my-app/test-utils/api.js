// Small helpers shared by the API tests.
export const getRequest = (path) => new Request(`http://localhost:3000${path}`);

export const postRequest = (path, body) =>
  new Request(`http://localhost:3000${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });

// Next 16 passes route params as a Promise.
export const withParams = (params) => ({ params: Promise.resolve(params) });

// Keeps expected error logging out of the test output.
export const silenceConsoleError = () => jest.spyOn(console, 'error').mockImplementation(() => {});
