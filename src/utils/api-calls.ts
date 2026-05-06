type PostOptions = {
  URL: string;
  payload?: string;
  token?: string;
};

type GetOptions = {
  URL: string;
  token?: string;
};

const apiPostRequest = async ({ URL, payload, token }: PostOptions) => {
  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (token) headers["Authorization"] = `Bearer ${token}`;

    const response = await fetch(URL, {
      method: "POST",
      body: payload,
      headers,
    });

    return response;
  } catch {
    return null;
  }
};

const apiGetRequest = async ({ URL, token }: GetOptions) => {
  try {
    const headers: Record<string, string> = {};
    if (token) headers["Authorization"] = `Bearer ${token}`;

    const response = await fetch(URL, { method: "GET", headers });

    return response;
  } catch {
    return null;
  }
};

export { apiPostRequest, apiGetRequest };
