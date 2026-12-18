export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const respond = (data: unknown, status = 200) => Response.json(data, {status, headers: {"Cache-Control":"no-store"}});
  if (request.method !== "GET") return respond({message:"Read-only endpoint"},405);
  const token = process.env.BLYNK_TOKEN;
  if (!token) return respond({message:"Blynk token is not configured"},503);
  const endpoint = (path: string) => "https://blynk.cloud/external/api/" + path + "?token=" + encodeURIComponent(token);
  try {
    const [reading, state] = await Promise.all([
      fetch(endpoint("getAll"),{signal:AbortSignal.timeout(8000)}),
      fetch(endpoint("isHardwareConnected"),{signal:AbortSignal.timeout(8000)})
    ]);
    if (!reading.ok) return respond({message:reading.status===400?"Blynk rejected the device credential":"Blynk data service unavailable"},502);
    const raw = await reading.json() as Record<string, unknown>;
    const val = (pin: number) => {
      const v = raw["v"+pin] ?? raw["V"+pin];
      if (typeof v!=="number" && (typeof v!=="string" || v.trim()==="")) return null;
      const n = Number(v);return Number.isFinite(n)?n:null;
    };
    let online: boolean|null = null;
    if(state.ok){const t=(await state.text()).trim();online=t==="true"?true:t==="false"?false:null;}
    return respond({online,sample:{voltage:val(0),current:val(1),power:val(2),temperature:val(3),humidity:val(4),light:val(5),overload:val(6),relay:val(7)}});
  } catch {return respond({message:"Could not reach Blynk. Please try again."},502);}
}
