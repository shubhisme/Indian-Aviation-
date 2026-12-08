export async function GET(
  request: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path } = await params;
  const pathStr = path.join("/");
  const { searchParams } = new URL(request.url);

  const pythonApiUrl = process.env.PYTHON_API_URL || "http://localhost:8000";
  const targetUrl = new URL(`${pythonApiUrl}/${pathStr}`);

  // Forward query parameters
  searchParams.forEach((value, key) => {
    targetUrl.searchParams.append(key, value);
  });

  console.log(`[Proxy] Fetching: ${targetUrl.toString()}`);

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 60000); // 60 second timeout

    const response = await fetch(targetUrl.toString(), {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      signal: controller.signal,
      cache: 'no-store',
    });

    clearTimeout(timeoutId);

    console.log(`[Proxy] Response status: ${response.status}`);

    const data = await response.json();

    return Response.json(data, { 
      status: response.status,
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      }
    });
  } catch (error: any) {
    console.error(`[Proxy] Error:`, error.message);
    
    if (error.name === 'AbortError') {
      return Response.json(
        {
          error: "Request timeout. Python backend is taking too long to respond.",
        },
        { status: 504 }
      );
    }

    return Response.json(
      {
        error: "Python API is not running or unreachable",
        detail: error.message,
      },
      { status: 502 }
    );
  }
}
