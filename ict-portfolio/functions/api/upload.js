/**
 * Cloudflare Pages Function: File Upload API
 * Handles file uploads (Images & PDF documents) to Cloudflare R2 Storage binding 'BUCKET'
 */

export async function onRequestPost(context) {
  const { env, request } = context;

  try {
    if (!env.BUCKET) {
      return new Response(JSON.stringify({ 
        error: "R2 Bucket 'BUCKET' binding not configured. Files are currently processed locally." 
      }), {
        status: 500,
        headers: { "Content-Type": "application/json" }
      });
    }

    const formData = await request.formData();
    const file = formData.get('file');

    if (!file) {
      return new Response(JSON.stringify({ error: "No file provided" }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }

    // Generate unique file key
    const ext = file.name.split('.').pop() || 'bin';
    const key = `uploads/${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${ext}`;

    await env.BUCKET.put(key, file.stream(), {
      httpMetadata: {
        contentType: file.type || 'application/octet-stream'
      }
    });

    const fileUrl = `/api/files/${key}`;

    return new Response(JSON.stringify({
      success: true,
      key,
      url: fileUrl,
      fileName: file.name,
      fileSize: file.size,
      contentType: file.type
    }), {
      status: 201,
      headers: { "Content-Type": "application/json" }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}
