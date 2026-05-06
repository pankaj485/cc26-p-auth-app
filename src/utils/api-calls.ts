type Payload = {
  URL: string;
  payload: string;
};

const apiPostRequest = async ({ URL, payload }: Payload) => {
  try {
    const response = await fetch(URL, {
      method: "POST",
      body: JSON.stringify(payload),
      headers: {
        "Content-Type": "application/json",
      },
    });

    return response;
  } catch (error) {
    return null;
  }
};

export { apiPostRequest };
