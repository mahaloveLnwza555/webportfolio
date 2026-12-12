/**
 * Cloudflare Pages Function: Certifications API
 * Supports CRUD operations connected to Cloudflare D1 Database binding 'DB'
 */

export async function onRequestGet(context) {
  const { env, params } = context;
  const id = params.id ? params.id[0] : null;

  try {
    if (!env.DB) {
      return new Response(JSON.stringify({ error: "D1 Database 'DB' binding not configured" }), {
        status: 500,
        headers: { "Content-Type": "application/json" }
      });
    }

    if (id) {
      const result = await env.DB.prepare("SELECT * FROM certifications WHERE id = ?").bind(id).first();
      if (!result) {
        return new Response(JSON.stringify({ error: "Certificate not found" }), {
          status: 404,
          headers: { "Content-Type": "application/json" }
        });
      }
      return new Response(JSON.stringify(result), {
        headers: { "Content-Type": "application/json" }
      });
    }

    const { results } = await env.DB.prepare("SELECT * FROM certifications ORDER BY display_order ASC, created_at DESC").all();
    return new Response(JSON.stringify(results), {
      headers: { "Content-Type": "application/json" }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}

export async function onRequestPost(context) {
  const { env, request } = context;

  try {
    const data = await request.json();
    const id = data.id || `cert-${Date.now()}`;

    await env.DB.prepare(
      `INSERT INTO certifications (id, title, issuer, year, description_th, pdf_url) 
       VALUES (?, ?, ?, ?, ?, ?)`
    ).bind(
      id,
      data.title,
      data.issuer,
      data.year,
      data.description_th || data.desc || '',
      data.pdf_url || data.pdfUrl || ''
    ).run();

    return new Response(JSON.stringify({ success: true, id }), {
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

export async function onRequestPut(context) {
  const { env, params, request } = context;
  const id = params.id ? params.id[0] : null;

  if (!id) {
    return new Response(JSON.stringify({ error: "Certificate ID is required" }), {
      status: 400,
      headers: { "Content-Type": "application/json" }
    });
  }

  try {
    const data = await request.json();

    await env.DB.prepare(
      `UPDATE certifications SET 
       title = ?, issuer = ?, year = ?, description_th = ?, pdf_url = ?
       WHERE id = ?`
    ).bind(
      data.title,
      data.issuer,
      data.year,
      data.description_th || data.desc || '',
      data.pdf_url || data.pdfUrl || '',
      id
    ).run();

    return new Response(JSON.stringify({ success: true, id }), {
      headers: { "Content-Type": "application/json" }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}

export async function onRequestDelete(context) {
  const { env, params } = context;
  const id = params.id ? params.id[0] : null;

  if (!id) {
    return new Response(JSON.stringify({ error: "Certificate ID is required" }), {
      status: 400,
      headers: { "Content-Type": "application/json" }
    });
  }

  try {
    await env.DB.prepare("DELETE FROM certifications WHERE id = ?").bind(id).run();
    return new Response(JSON.stringify({ success: true, deletedId: id }), {
      headers: { "Content-Type": "application/json" }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}
