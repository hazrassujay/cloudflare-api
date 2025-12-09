export default {
  async fetch(request) {
    const url = new URL(request.url);

    // --- GET API EXAMPLE ---
    if (url.pathname === "/api/hello") {
      return Response.json({ message: "Hello from Cloudflare API!" });
    }

    // --- GET with parameters ---
    if (url.pathname === "/api/add") {
      const a = Number(url.searchParams.get("a") || 0);
      const b = Number(url.searchParams.get("b") || 0);
      return Response.json({ a, b, result: a + b });
    }

    // --- POST API Example ---
    if (url.pathname === "/api/postData" && request.method === "POST") {
      const body = await request.json();
      return Response.json({
        received: body,
        status: "Data received successfully!"
      });
    }

    return new Response("Not Found", { status: 404 });
  },
};
