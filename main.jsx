import { useState, useEffect, useMemo } from "react";

const STORAGE_KEY = "reportes-policiales-app-v2";
const SESSION_KEY = "reportes-policiales-session-v1";

const tipos = [
  "Visita institucional",
  "Punto de control",
  "Resumen de turno",
  "Seguridad escolar",
  "Ubicación de menor",
  "Acción preventiva general",
  "Situación o caso policial",
  "Patrullaje vehicular",
  "Caso médico / herido por arma de fuego",
  "Reunión de coordinación",
];

const usuarios = [
  { nombre: "Capitán 11401 Kevin Staff", posicion: "11401" },
  { nombre: "Teniente 16815 Victor Torres", posicion: "16815" },
  { nombre: "Sargento Segundo 23173 Reinaldo Miranda", posicion: "23173" },
  { nombre: "Cabo Primero 27526 Nicole Gudiño", posicion: "27526" },
  { nombre: "Subteniente 18545 Francisco Quintero", posicion: "18545" },
  { nombre: "Sargento Primero 22118 Mirian Arboleda", posicion: "22118" },
  { nombre: "Cabo Primero 27331 Noriel Quiel", posicion: "27331" },
  { nombre: "Cabo Segundo 28170 Jesus Tenorio", posicion: "28170" },
  { nombre: "Sargento Primero 19754 Rolando Beker", posicion: "19754" },
  { nombre: "Cabo Segundo 29132 Oliver Gonzalez", posicion: "29132" },
  { nombre: "Agente 43593 Mitzury Marin", posicion: "43593" },
  { nombre: "Subteniente 18755 Gregorio Gonzalez", posicion: "18755" },
  { nombre: "Sargento Segundo 21494 Liseika Delgado", posicion: "21494" },
  { nombre: "Sargento Segundo 24064 Dalehira Ortiz", posicion: "24064" },
  { nombre: "Sargento Segundo 19613 Cristian Aparicio", posicion: "19613" },
  { nombre: "Cabo Primero 24986 Luis Maxwell", posicion: "24986" },
];

const initialForm = {
  tipo: "Visita institucional",
  zona: "8ª Zona de Policía Oeste",
  servicio: "Servicio de Policía de Niñez y Adolescencia",
  fecha: "", hora: "", lugar: "", reporta: "",
  observacion: "", resultado: "Sin novedad.",
  institucion: "", vehiculo: "", conductor: "",
  jefeDispositivo: "", estado: "En desarrollo.",
  turno: "18:00 a 06:00 horas", grupo: "C", modalidad: "6x3",
  casos: "01", tipoCaso: "", autoridadCaso: "",
  sitigpol: "01", recorridos: "01",
  plantel: "", actividad: "período de recreo",
  nombreMenor: "", edad: "", condicion: "",
  alertante: "", cedulaAlertante: "", antecedente: "",
  fiscalia: "Fiscalía de Personas Desaparecidas", enlaceInstitucional: "",
  accionGeneral: "Recorrido preventivo",
  objetivoGeneral: "prevenir situaciones de riesgo y mantener presencia policial",
  detalleGeneral: "",
  situacionCaso: "Vulnerabilidad social",
  personaVerificada: "", autoVerificado: "", autoridadCoordinada: "",
  accionTomadaCaso: "", unidadCaptora: "",
  datosMenorCompleto: "", descripcionLesiones: "",
  acompanante: "", estadoSalud: "", versionHechos: "",
};

function buildReport(form) {
  const header = `${form.zona}\n${form.servicio}`;
  const common = `Fecha: ${form.fecha || "[fecha]"}\nHora: ${form.hora || "[hora]"}\nLugar: ${form.lugar || "[lugar]"}`;
  const reporta = `Reporta:\n${form.reporta || "[nombre, rango y número]"}\n\n🇵🇦 DIOS Y PATRIA 🇵🇦`;

  if (form.tipo === "Visita institucional") {
    return `${header}\n\n${common}\nAcción Policial: Visita y supervisión de institución pública\n\nNarrativa:\nPara conocimiento de mis superiores, informo que en la fecha, hora y lugar antes descritos, unidades del Servicio de Policía de Niñez y Adolescencia realizaron visita y supervisión preventiva en las instalaciones de ${form.institucion || "[institución]"}, con la finalidad de verificar las condiciones del entorno y mantener la presencia institucional en el área.\n\nDurante la diligencia se efectuó recorrido en los alrededores de dichas instalaciones, no registrándose novedad al momento.\n\nLa presente acción se desarrolla en cumplimiento de los lineamientos preventivos orientados a fortalecer la presencia policial y las acciones de vigilancia en beneficio de la comunidad.\n\nResultado:\n${form.resultado}\n\n${reporta}`;
  }
  if (form.tipo === "Punto de control") {
    return `${header}\n\n${common}\nAcción Policial: Punto de control\n\nNarrativa:\nPara conocimiento de mis superiores, informo que en la fecha, hora y lugar antes descritos, ${form.jefeDispositivo || "la unidad policial"} procedió a activar un dispositivo policial mediante punto de control, a bordo del vehículo ${form.vehiculo || "[vehículo]"}, conducido por ${form.conductor || "[conductor]"}.\n\nDicho dispositivo tiene como finalidad reforzar la presencia policial en el área, realizar verificaciones a vehículos y ciudadanos que transitan por el sector, así como mantener vigilancia preventiva, con el objetivo de prevenir situaciones delictivas y brindar mayor seguridad a los residentes y transeúntes.\n\nResultado:\n${form.estado}\n\n${reporta}`;
  }
  if (form.tipo === "Resumen de turno") {
    return `${header}\n\nFecha: ${form.fecha || "[fecha]"}\n\nAsunto: Resumen de turno (${form.turno}) – Grupo "${form.grupo}" (${form.modalidad})\n\nNarrativa:\nPara conocimiento de mis superiores, informo resumen de las acciones desarrolladas durante el turno antes descrito.\n\nDurante el servicio se mantuvo ${form.casos} caso(s) relacionado(s) con personas menores de edad: ${form.tipoCaso || "[tipo de caso]"}${form.autoridadCaso ? `, a órdenes de ${form.autoridadCaso}` : ""}.\n\nAsimismo, se registraron las siguientes acciones policiales:\n- ${form.sitigpol} actuación(es) registrada(s) en SITIGPOL.\n- ${form.recorridos} recorrido(s) preventivo(s).\n\nResultado:\n${form.resultado || "Servicio desarrollado sin novedad adicional relevante."}\n\n${reporta}`;
  }
  if (form.tipo === "Seguridad escolar") {
    return `${header}\n\n${common}\nAcción Policial: Seguridad y prevención en centro educativo\n\nNarrativa:\nPara conocimiento de mis superiores, informo que en la fecha, hora y lugar antes descritos, unidades del Servicio de Policía de Niñez y Adolescencia brindaron seguridad y vigilancia durante ${form.actividad || "[actividad]"} en ${form.plantel || "[plantel]"}, con la finalidad de prevenir situaciones de riesgo, mantener el orden público y garantizar la integridad física de la población estudiantil.\n\nDurante el desarrollo de la actividad, se realizaron recorridos preventivos en los alrededores del plantel educativo, observándose un ambiente tranquilo, sin registrarse novedades relevantes.\n\nObservación:\n${form.observacion || "Se mantuvo presencia policial activa y monitoreo constante en el área."}\n\nResultado:\n${form.resultado}\n\n${reporta}`;
  }
  if (form.tipo === "Acción preventiva general") {
    return `${header}\n\n${common}\nAcción Policial: ${form.accionGeneral || "[acción policial]"}\n\nNarrativa:\nPara conocimiento de mis superiores, informo que en la fecha, hora y lugar antes descritos, unidades del Servicio de Policía de Niñez y Adolescencia realizaron ${(form.accionGeneral || "[acción policial]").toLowerCase()} en ${form.lugar || "[lugar]"}, con la finalidad de ${form.objetivoGeneral || "[objetivo]"}. ${form.detalleGeneral || "Durante la diligencia se mantuvo presencia preventiva, observación constante y verificación del área, sin registrarse novedad relevante al momento."}\n\nResultado:\n${form.resultado}\n\n${reporta}`;
  }
  if (form.tipo === "Reunión de coordinación") {
    return `${header}\n\n${common}\nAcción Policial: Reunión de coordinación\n\nNarrativa:\nPara conocimiento de mis superiores, informo que en la fecha, hora y lugar antes descritos, se llevó a cabo una reunión de coordinación con autoridades del plantel o institución, con el objetivo de fortalecer las estrategias de seguridad y prevención.\n\nDurante la reunión se abordaron temas relacionados con la seguridad institucional, programas preventivos y acciones conjuntas entre la Policía Nacional y la administración del centro.\n\nAsimismo, se establecieron acuerdos orientados a reforzar la presencia policial, mejorar la comunicación interinstitucional y garantizar un ambiente seguro para la comunidad.\n\nResultado:\n${form.resultado}\n\n${reporta}`;
  }
  if (form.tipo === "Patrullaje vehicular") {
    return `${header}\n\n${common}\nAcción Policial: Patrullaje vehicular\n\nNarrativa:\nPara conocimiento de mis superiores, informo que en la fecha, hora y lugar antes descritos, unidades del Servicio de Policía de Niñez y Adolescencia se mantenían realizando labores de patrullaje vehicular preventivo en el sector indicado, con la finalidad de mantener la presencia policial, prevenir situaciones de riesgo y garantizar la seguridad ciudadana.\n\nDurante el desarrollo del patrullaje se efectuaron recorridos constantes, observación del área y verificación de situaciones relevantes, no registrándose novedad al momento.\n\nResultado:\n${form.resultado}\n\n${reporta}`;
  }
  if (form.tipo === "Caso médico / herido por arma de fuego") {
    return `${header}\n\n${common}\nSituación: Persona menor de edad herida con arma de fuego\n\nDatos de la persona menor de edad:\n${form.datosMenorCompleto || "[datos completos del menor]"}\n\nNarrativa:\nPara conocimiento de los superiores, se informa que la persona menor de edad antes descrita fue ingresada al centro médico ubicado en ${form.lugar || "[lugar]"}. ${form.acompanante ? `La misma se encontraba acompañada por ${form.acompanante}. ` : ""}El menor presenta ${form.descripcionLesiones || "[lesiones]"}, manteniéndose ${form.estadoSalud || "[estado]"}.\n\n${form.versionHechos || "Según versiones preliminares, se registró un hecho violento con arma de fuego, cuyas circunstancias se mantienen bajo investigación."}\n\nResultado:\n${form.resultado || "Menor atendido en centro hospitalario."}\n\n${reporta}`;
  }
  if (form.tipo === "Situación o caso policial") {
    if (form.situacionCaso === "Vulnerabilidad social") {
      return `${header}\n\n${common}\nSituación: Vulnerabilidad social\n\nDatos de la persona menor de edad:\n${form.personaVerificada || "[datos del menor]"}\n\nNarrativa:\nPara conocimiento de mis superiores, informo que en la fecha, hora y lugar antes descritos, mientras unidades policiales realizaban labores de patrullaje preventivo, se detectó una situación relacionada con un menor de edad en condición de vulnerabilidad social.\n\n${form.detalleGeneral || "El menor fue ubicado en circunstancias que evidencian posible riesgo social, requiriendo intervención institucional para la protección de sus derechos."}\n\nAcción tomada:\n${form.accionTomadaCaso || "Se realizaron coordinaciones con SENNIAF para su debida atención y aplicación de medidas de protección."}\n\nResultado:\n${form.resultado || "Menor canalizado para protección institucional."}\n\n${reporta}`;
    }
    if (form.situacionCaso === "Menor a deshoras (Toque de queda)") {
      return `${header}\n\n${common}\nSituación: Menor a deshora\n\nDatos de la persona menor de edad:\n${form.personaVerificada || "[datos del menor]"}\n\nNarrativa:\nPara conocimiento de mis superiores, informo que en la fecha, hora y lugar antes descritos, unidades policiales detectaron a un menor de edad deambulando en la vía pública sin la supervisión de un adulto responsable, en horario restringido.\n\nDicha conducta constituye una infracción a la Resolución D.S-01 del 27 de julio de 2009, la cual establece el toque de queda para menores de edad.\n\nEl menor fue abordado y verificado por las unidades policiales, confirmando su condición de deshoras.\n\nAcción tomada:\n${form.accionTomadaCaso || "El menor fue puesto a órdenes de SENNIAF mediante el oficio correspondiente para la aplicación de medidas de protección."}\n\nResultado:\n${form.resultado || "Menor remitido a la autoridad competente por deshoras."}\n\n${reporta}`;
    }
    if (form.situacionCaso === "Supuesto delito contra la seguridad colectiva (PIAF)") {
      return `${header}\n\n${common}\nCaso: Supuesto Delito Contra la Seguridad Colectiva (PIAF)\n\nDatos de la persona menor de edad:\n${form.personaVerificada || "[datos del menor]"}\n\nNarrativa:\nPara conocimiento de mis superiores, informo que en la fecha, hora y lugar antes descritos, unidades policiales que realizaban recorrido preventivo observaron una conducta inusual en el ciudadano.\n\nAl momento de aplicar el artículo 325 del Código Procesal Penal para su verificación, el mismo se negó y opuso resistencia, iniciando forcejeo con las unidades policiales.\n\nDurante la intervención, se logra ubicar un arma de fuego en posesión del ciudadano, por lo que se procede con su aprehensión, haciéndole de conocimiento los artículos correspondientes.\n\nEvidencia:\n${form.detalleGeneral || "[descripción del arma, serie y municiones]"}\n\nAcción tomada:\n${form.accionTomadaCaso || "Se coordinó con la Fiscalía de Adolescencia, ordenando el traslado del menor con la documentación correspondiente."}\n\nResultado:\n${form.resultado || "Aprehensión realizada y menor puesto a órdenes de la autoridad competente."}\n\n${reporta}`;
    }
    if (form.situacionCaso === "Supuesto delito contra la seguridad colectiva (Droga)") {
      return `${header}\n\n${common}\nSituación: Supuesto delito contra la seguridad colectiva (Droga)\n\nDatos de la persona menor de edad:\n${form.personaVerificada || "[datos del menor]"}\n\nNarrativa:\nPara conocimiento de mis superiores, informo que en la fecha, hora y lugar antes descritos, unidades policiales procedieron a la verificación de un ciudadano que mantenía una actitud inusual o sospechosa.\n\nAl momento de la intervención, se le dio la voz de alto y se le informó sobre el procedimiento conforme al artículo 325 del Código Procesal Penal, procediendo a realizar registro corporal.\n\nDurante dicha diligencia, se ubicó presunta sustancia ilícita en posesión del ciudadano, consistente en ${form.detalleGeneral || "[descripción de la sustancia y cantidad]"}, así como dinero en efectivo.\n\nPor tal motivo, se le informa sobre su aprehensión por presunto delito relacionado con drogas, siendo trasladado a la Sala de Atención Ciudadana para los trámites correspondientes.\n\nAcción tomada:\n${form.accionTomadaCaso || "Se coordinó con la Fiscalía de Adolescencia correspondiente, quien ordenó el traslado del menor con la documentación pertinente."}\n\nResultado:\n${form.resultado || "Aprehensión realizada y menor puesto a órdenes de la autoridad competente."}\n\n${reporta}`;
    }
    return `${header}\n\n${common}\nSituación: ${form.situacionCaso || "[situación]"}\n\nNarrativa:\nPara conocimiento de mis superiores, informo que en la fecha, hora y lugar antes descritos, unidades del Servicio de Policía de Niñez y Adolescencia atendieron una situación relacionada con ${form.situacionCaso || "[situación]"}. ${form.personaVerificada ? `Se verificó a ${form.personaVerificada}. ` : ""}${form.autoVerificado ? `Se verificó el vehículo ${form.autoVerificado}. ` : ""}${form.detalleGeneral || "Al llegar al sitio se evaluaron las circunstancias y se adoptaron las medidas preventivas y operativas correspondientes."}\n\nAcción tomada:\n${form.accionTomadaCaso || `Se realizaron las coordinaciones correspondientes${form.autoridadCoordinada ? ` con ${form.autoridadCoordinada}` : ""}, dejando constancia de lo actuado.`}\n\nResultado:\n${form.resultado || "Situación atendida sin novedad adicional."}\n\n${reporta}`;
  }
  return `${header}\n\n${common}\nSituación: Ubicación de persona menor de edad con denuncia de desaparecido\n\nDatos de la persona menor de edad:\n1. ${form.nombreMenor || "[nombre del menor]"}, de ${form.edad || "[edad]"} años aproximadamente.${form.antecedente ? ` ${form.antecedente}` : ""}\n\nNarrativa:\nPara conocimiento de mis superiores, informo que en la fecha, hora y lugar antes descritos, fue ubicada una persona menor de edad en ${form.lugar || "[lugar]"}. La ubicación fue alertada por ${form.alertante || "[alertante]"}${form.cedulaAlertante ? `, con cédula ${form.cedulaAlertante}` : ""}, quien manifestó que el joven se encontraba en condición de ${form.condicion || "[condición]"}.\n\nUna vez verificada la situación, se realizaron las coordinaciones correspondientes con ${form.fiscalia || "[fiscalía]"}${form.enlaceInstitucional ? ` y con ${form.enlaceInstitucional}` : ""}, a fin de garantizar su protección y restitución de derechos.\n\nAcción tomada:\nPosteriormente, el menor fue puesto a órdenes de la autoridad competente para el trámite correspondiente y la aplicación de medidas de protección.\n\nResultado:\n${form.resultado || "Menor ubicado y canalizado a la autoridad competente."}\n\n${reporta}`;
}

function LoginScreen({ onLogin }) {
  const [usuario, setUsuario] = useState("");
  const [posicion, setPosicion] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    const encontrado = usuarios.find((u) => u.nombre === usuario);
    if (!encontrado) { setError("Seleccione una unidad."); return; }
    if (encontrado.posicion !== posicion.trim()) { setError("# de posición incorrecto."); return; }
    setError("");
    onLogin(encontrado);
  };

  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(135deg,#0a1628 0%,#0d2344 50%,#091d38 100%)", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Georgia',serif", padding:"1rem" }}>
      <div style={{ width:"100%", maxWidth:"420px", background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.12)", borderRadius:"20px", padding:"2.5rem", backdropFilter:"blur(20px)", boxShadow:"0 25px 60px rgba(0,0,0,0.5)" }}>
        <div style={{ textAlign:"center", marginBottom:"2rem" }}>
          <div style={{ fontSize:"3rem", marginBottom:"0.75rem" }}>🛡️</div>
          <div style={{ color:"#c9a84c", fontSize:"0.7rem", letterSpacing:"3px", textTransform:"uppercase", marginBottom:"0.5rem" }}>Policía Nacional · Panamá</div>
          <h1 style={{ color:"#fff", fontSize:"1.4rem", fontWeight:"700", margin:"0 0 0.3rem" }}>Asistente de Reportes</h1>
          <p style={{ color:"rgba(255,255,255,0.45)", fontSize:"0.85rem", margin:0 }}>Servicio de Niñez y Adolescencia</p>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:"1rem" }}>
          <div>
            <label style={{ display:"block", color:"rgba(255,255,255,0.6)", fontSize:"0.75rem", letterSpacing:"1px", textTransform:"uppercase", marginBottom:"0.5rem" }}>Unidad</label>
            <select value={usuario} onChange={(e) => setUsuario(e.target.value)} style={{ width:"100%", background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.15)", borderRadius:"10px", padding:"0.75rem 1rem", color: usuario ? "#fff" : "rgba(255,255,255,0.35)", fontSize:"0.9rem", outline:"none", cursor:"pointer", fontFamily:"'Georgia',serif" }}>
              <option value="">Seleccione unidad</option>
              {usuarios.map((u) => <option key={u.nombre} value={u.nombre}>{u.nombre}</option>)}
            </select>
          </div>
          <div>
            <label style={{ display:"block", color:"rgba(255,255,255,0.6)", fontSize:"0.75rem", letterSpacing:"1px", textTransform:"uppercase", marginBottom:"0.5rem" }}># de Posición</label>
            <input value={posicion} onChange={(e) => setPosicion(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleLogin()} placeholder="Ingrese su número" style={{ width:"100%", background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.15)", borderRadius:"10px", padding:"0.75rem 1rem", color:"#fff", fontSize:"0.9rem", outline:"none", boxSizing:"border-box", fontFamily:"'Georgia',serif" }} />
          </div>
          {error && <div style={{ color:"#f87171", fontSize:"0.85rem", textAlign:"center" }}>{error}</div>}
          <button onClick={handleLogin} style={{ width:"100%", padding:"0.85rem", background:"linear-gradient(135deg,#c9a84c,#a8863c)", border:"none", borderRadius:"10px", color:"#0a1628", fontWeight:"700", fontSize:"0.95rem", cursor:"pointer", fontFamily:"'Georgia',serif" }}>
            Ingresar
          </button>
        </div>
        <div style={{ textAlign:"center", marginTop:"1.5rem", color:"rgba(255,255,255,0.2)", fontSize:"0.75rem" }}>🇵🇦 DIOS Y PATRIA 🇵🇦</div>
      </div>
    </div>
  );
}

const inp = { width:"100%", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.12)", borderRadius:"8px", padding:"0.6rem 0.8rem", color:"#e8edf5", fontSize:"0.85rem", outline:"none", boxSizing:"border-box", fontFamily:"'Georgia',serif" };
const lbl = { display:"block", color:"rgba(255,255,255,0.5)", fontSize:"0.7rem", letterSpacing:"1px", textTransform:"uppercase", marginBottom:"0.3rem" };

function Field({ name, label, placeholder = "", form, update }) {
  return <div><label style={lbl}>{label}</label><input name={name} value={form[name]} onChange={update} placeholder={placeholder} style={inp} /></div>;
}
function TextArea({ name, label, rows = 3, placeholder = "", form, update }) {
  return <div><label style={lbl}>{label}</label><textarea name={name} value={form[name]} onChange={update} rows={rows} placeholder={placeholder} style={{ ...inp, resize:"vertical", lineHeight:"1.5" }} /></div>;
}
function Btn({ onClick, children, gold, small }) {
  return <button onClick={onClick} style={{ padding: small ? "0.45rem 0.9rem" : "0.65rem 1.2rem", background: gold ? "linear-gradient(135deg,#c9a84c,#a8863c)" : "rgba(255,255,255,0.06)", border: gold ? "none" : "1px solid rgba(255,255,255,0.15)", borderRadius:"8px", color: gold ? "#0a1628" : "#e8edf5", fontWeight: gold ? "700" : "500", fontSize: small ? "0.78rem" : "0.85rem", cursor:"pointer", fontFamily:"'Georgia',serif", whiteSpace:"nowrap" }}>{children}</button>;
}

export default function App() {
  const [form, setForm] = useState(initialForm);
  const [history, setHistory] = useState([]);
  const [filter, setFilter] = useState("");
  const [copied, setCopied] = useState(false);
  const [session, setSession] = useState(null);
  const [tab, setTab] = useState("form");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) { const p = JSON.parse(raw); if (p.form) setForm({ ...initialForm, ...p.form }); if (Array.isArray(p.history)) setHistory(p.history); }
      const ss = localStorage.getItem(SESSION_KEY);
      if (ss) { const ps = JSON.parse(ss); setSession(ps); setForm(prev => ({ ...prev, reporta: ps.nombre })); }
    } catch {}
  }, []);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ form, history })); } catch {}
  }, [form, history]);

  const reporte = useMemo(() => buildReport(form), [form]);
  const update = (e) => { const { name, value } = e.target; setForm(prev => ({ ...prev, [name]: value })); };
  const resetForm = () => setForm(prev => ({ ...initialForm, tipo: prev.tipo, zona: prev.zona, servicio: prev.servicio, reporta: prev.reporta }));
  const saveReport = () => {
    const item = { id: Date.now(), tipo: form.tipo, fecha: form.fecha || "Sin fecha", lugar: form.lugar || "Sin lugar", reporta: form.reporta || "Sin reportante", contenido: reporte, form };
    setHistory(prev => [item, ...prev].slice(0, 30));
  };
  const copyReport = async () => { await navigator.clipboard.writeText(reporte); setCopied(true); setTimeout(() => setCopied(false), 1600); };
  const exportTxt = () => { const blob = new Blob([reporte], { type:"text/plain;charset=utf-8" }); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = `reporte-${form.tipo.toLowerCase().replace(/\s+/g,"-")}.txt`; a.click(); URL.revokeObjectURL(url); };
  const handleLogin = (user) => { setSession(user); localStorage.setItem(SESSION_KEY, JSON.stringify(user)); setForm(prev => ({ ...prev, reporta: user.nombre })); };
  const handleLogout = () => { setSession(null); localStorage.removeItem(SESSION_KEY); setForm(prev => ({ ...prev, reporta: "" })); };

  const filteredHistory = history.filter(item => { const q = filter.toLowerCase(); return !q || item.tipo.toLowerCase().includes(q) || item.lugar.toLowerCase().includes(q) || item.fecha.toLowerCase().includes(q); });

  if (!session) return <LoginScreen onLogin={handleLogin} />;

  const panel = { background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:"16px", padding:"1.25rem" };

  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(135deg,#0a1628 0%,#0d2344 60%,#091d38 100%)", fontFamily:"'Georgia',serif", color:"#e8edf5" }}>
      {/* Header */}
      <div style={{ background:"rgba(0,0,0,0.3)", borderBottom:"1px solid rgba(255,255,255,0.08)", padding:"0.9rem 1.5rem", display:"flex", alignItems:"center", justifyContent:"space-between", gap:"1rem", flexWrap:"wrap" }}>
        <div style={{ display:"flex", alignItems:"center", gap:"1rem" }}>
          <div style={{ fontSize:"1.8rem" }}>🛡️</div>
          <div>
            <div style={{ color:"#c9a84c", fontSize:"0.65rem", letterSpacing:"2px", textTransform:"uppercase" }}>Policía Nacional · Niñez y Adolescencia</div>
            <div style={{ fontSize:"1.1rem", fontWeight:"700", color:"#fff" }}>Asistente de Reportes</div>
          </div>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:"0.75rem" }}>
          <div style={{ textAlign:"right" }}>
            <div style={{ fontSize:"0.7rem", color:"rgba(255,255,255,0.4)", textTransform:"uppercase", letterSpacing:"1px" }}>Activo</div>
            <div style={{ fontSize:"0.85rem", color:"#c9a84c" }}>{session.nombre.split(" ").slice(0,2).join(" ")}</div>
          </div>
          <Btn onClick={handleLogout} small>Salir</Btn>
        </div>
      </div>

      {/* Main grid */}
      <div style={{ maxWidth:"1400px", margin:"0 auto", padding:"1.5rem", display:"grid", gridTemplateColumns:"1fr 1fr", gap:"1.5rem" }}>

        {/* LEFT */}
        <div style={{ display:"flex", flexDirection:"column", gap:"1rem" }}>
          <div style={{ display:"flex", gap:"0.5rem" }}>
            {["form","history"].map(t => (
              <button key={t} onClick={() => setTab(t)} style={{ padding:"0.5rem 1.2rem", borderRadius:"8px", border:`1px solid ${tab===t ? "rgba(201,168,76,0.4)" : "rgba(255,255,255,0.1)"}`, background: tab===t ? "rgba(201,168,76,0.15)" : "transparent", color: tab===t ? "#c9a84c" : "rgba(255,255,255,0.5)", fontSize:"0.82rem", cursor:"pointer", fontFamily:"'Georgia',serif" }}>
                {t === "form" ? "📋 Formulario" : `🗂 Historial (${history.length})`}
              </button>
            ))}
          </div>

          {tab === "form" && (
            <div style={panel}>
              <div style={{ display:"flex", flexDirection:"column", gap:"0.9rem" }}>
                <div>
                  <label style={lbl}>Tipo de reporte</label>
                  <select name="tipo" value={form.tipo} onChange={update} style={{ ...inp, cursor:"pointer" }}>
                    {tipos.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0.75rem" }}>
                  <Field name="zona" label="Zona" form={form} update={update} />
                  <Field name="servicio" label="Servicio" form={form} update={update} />
                  <Field name="fecha" label="Fecha" placeholder="Jueves, 19 de marzo de 2026" form={form} update={update} />
                  <Field name="hora" label="Hora" placeholder="01:00" form={form} update={update} />
                  <div style={{ gridColumn:"1/-1" }}><Field name="lugar" label="Lugar" placeholder="Calidonia, Avenida México" form={form} update={update} /></div>
                  <div style={{ gridColumn:"1/-1" }}><Field name="reporta" label="Reporta" form={form} update={update} /></div>
                </div>

                {form.tipo === "Visita institucional" && <Field name="institucion" label="Institución" placeholder="SENNIAF" form={form} update={update} />}

                {form.tipo === "Punto de control" && (
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0.75rem" }}>
                    <div style={{ gridColumn:"1/-1" }}><Field name="jefeDispositivo" label="Jefe del dispositivo" form={form} update={update} /></div>
                    <Field name="vehiculo" label="Vehículo" form={form} update={update} />
                    <Field name="conductor" label="Conductor" form={form} update={update} />
                    <div style={{ gridColumn:"1/-1" }}><Field name="estado" label="Estado" form={form} update={update} /></div>
                  </div>
                )}

                {form.tipo === "Resumen de turno" && (
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0.75rem" }}>
                    <Field name="turno" label="Turno" form={form} update={update} />
                    <Field name="grupo" label="Grupo" form={form} update={update} />
                    <Field name="modalidad" label="Modalidad" form={form} update={update} />
                    <Field name="casos" label="Cantidad de casos" form={form} update={update} />
                    <Field name="tipoCaso" label="Tipo de caso" form={form} update={update} />
                    <Field name="autoridadCaso" label="Autoridad" form={form} update={update} />
                    <Field name="sitigpol" label="Acciones SITIGPOL" form={form} update={update} />
                    <Field name="recorridos" label="Recorridos preventivos" form={form} update={update} />
                  </div>
                )}

                {form.tipo === "Seguridad escolar" && (
                  <>
                    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0.75rem" }}>
                      <Field name="plantel" label="Plantel" form={form} update={update} />
                      <Field name="actividad" label="Actividad" form={form} update={update} />
                    </div>
                    <TextArea name="observacion" label="Observación" rows={3} form={form} update={update} />
                  </>
                )}

                {form.tipo === "Ubicación de menor" && (
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0.75rem" }}>
                    <Field name="nombreMenor" label="Nombre del menor" form={form} update={update} />
                    <Field name="edad" label="Edad" form={form} update={update} />
                    <Field name="condicion" label="Condición" form={form} update={update} />
                    <Field name="alertante" label="Alertante" form={form} update={update} />
                    <Field name="cedulaAlertante" label="Cédula alertante" form={form} update={update} />
                    <Field name="fiscalia" label="Fiscalía" form={form} update={update} />
                    <div style={{ gridColumn:"1/-1" }}><TextArea name="antecedente" label="Antecedente" rows={2} form={form} update={update} /></div>
                    <div style={{ gridColumn:"1/-1" }}><Field name="enlaceInstitucional" label="Enlace institucional" form={form} update={update} /></div>
                  </div>
                )}

                {form.tipo === "Acción preventiva general" && (
                  <>
                    <div>
                      <label style={lbl}>Acción policial específica</label>
                      <select name="accionGeneral" value={form.accionGeneral} onChange={update} style={{ ...inp, cursor:"pointer" }}>
                        {["Visita a centros educativos","Verificación de centros educativos","Supervisión de locales comerciales","Recorrido preventivo","Verificación de canchas y campos deportivos","Verificación de personas","Verificación de autos","Verificación de alarma"].map(o => <option key={o}>{o}</option>)}
                      </select>
                    </div>
                    <Field name="objetivoGeneral" label="Objetivo" form={form} update={update} />
                    <TextArea name="detalleGeneral" label="Detalle u observación" rows={3} form={form} update={update} />
                  </>
                )}

                {form.tipo === "Caso médico / herido por arma de fuego" && (
                  <>
                    <TextArea name="datosMenorCompleto" label="Datos completos del menor" rows={3} form={form} update={update} />
                    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0.75rem" }}>
                      <Field name="acompanante" label="Acompañante" form={form} update={update} />
                      <Field name="estadoSalud" label="Estado de salud" form={form} update={update} />
                    </div>
                    <TextArea name="descripcionLesiones" label="Lesiones" rows={2} form={form} update={update} />
                    <TextArea name="versionHechos" label="Versión de los hechos" rows={3} form={form} update={update} />
                  </>
                )}

                {form.tipo === "Situación o caso policial" && (
                  <>
                    <div>
                      <label style={lbl}>Situación o caso</label>
                      <select name="situacionCaso" value={form.situacionCaso} onChange={update} style={{ ...inp, cursor:"pointer" }}>
                        {["Vulnerabilidad social","Menor a deshoras (Toque de queda)","Supuesto delito contra la seguridad colectiva (PIAF)","Supuesto delito contra la seguridad colectiva (Droga)","Supuesto delito contra la seguridad colectiva (posesión de arma de fuego)","Irrespeto a unidad policial","Protección","Riña","Riesgo social"].map(o => <option key={o}>{o}</option>)}
                      </select>
                    </div>
                    <TextArea name="personaVerificada" label="Datos del menor / persona" rows={2} form={form} update={update} />
                    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0.75rem" }}>
                      <Field name="autoVerificado" label="Vehículo verificado" form={form} update={update} />
                      <Field name="unidadCaptora" label="Unidad captora" form={form} update={update} />
                      <div style={{ gridColumn:"1/-1" }}><Field name="autoridadCoordinada" label="Autoridad coordinada" form={form} update={update} /></div>
                    </div>
                    <TextArea name="detalleGeneral" label="Detalle / evidencia" rows={3} form={form} update={update} />
                    <TextArea name="accionTomadaCaso" label="Acción tomada" rows={3} form={form} update={update} />
                  </>
                )}

                {form.tipo !== "Punto de control" && (
                  <TextArea name="resultado" label="Resultado" rows={2} form={form} update={update} />
                )}

                <div style={{ display:"flex", flexWrap:"wrap", gap:"0.5rem", paddingTop:"0.5rem", borderTop:"1px solid rgba(255,255,255,0.08)" }}>
                  <Btn onClick={copyReport} gold>{copied ? "✓ Copiado" : "Copiar"}</Btn>
                  <Btn onClick={saveReport}>💾 Guardar</Btn>
                  <Btn onClick={exportTxt}>⬇ TXT</Btn>
                  <Btn onClick={resetForm}>🗑 Limpiar</Btn>
                </div>
              </div>
            </div>
          )}

          {tab === "history" && (
            <div style={panel}>
              <div style={{ marginBottom:"1rem" }}>
                <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Buscar por tipo, fecha o lugar..." style={{ ...inp, width:"100%", boxSizing:"border-box" }} />
              </div>
              {filteredHistory.length === 0
                ? <div style={{ color:"rgba(255,255,255,0.3)", fontSize:"0.85rem", textAlign:"center", padding:"2rem 0" }}>No hay reportes guardados.</div>
                : <div style={{ display:"flex", flexDirection:"column", gap:"0.75rem", maxHeight:"600px", overflowY:"auto" }}>
                  {filteredHistory.map(item => (
                    <div key={item.id} style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:"10px", padding:"0.9rem" }}>
                      <div style={{ fontWeight:"700", color:"#c9a84c", fontSize:"0.85rem" }}>{item.tipo}</div>
                      <div style={{ color:"rgba(255,255,255,0.5)", fontSize:"0.78rem", marginTop:"0.2rem" }}>{item.fecha} · {item.lugar}</div>
                      <div style={{ color:"rgba(255,255,255,0.4)", fontSize:"0.75rem" }}>{item.reporta}</div>
                      <div style={{ display:"flex", gap:"0.4rem", marginTop:"0.6rem" }}>
                        <Btn small onClick={() => { setForm({ ...initialForm, ...item.form }); setTab("form"); }}>Cargar</Btn>
                        <Btn small onClick={() => { const blob = new Blob([item.contenido], { type:"text/plain" }); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = `reporte-${item.id}.txt`; a.click(); }}>Descargar</Btn>
                        <Btn small onClick={() => setHistory(prev => prev.filter(x => x.id !== item.id))}>Eliminar</Btn>
                      </div>
                    </div>
                  ))}
                </div>
              }
            </div>
          )}
        </div>

        {/* RIGHT - Preview */}
        <div style={{ display:"flex", flexDirection:"column", gap:"1rem" }}>
          <div style={{ color:"rgba(255,255,255,0.5)", fontSize:"0.75rem", letterSpacing:"2px", textTransform:"uppercase" }}>Vista previa · {form.tipo}</div>
          <div style={{ ...panel, flex:1 }}>
            <pre style={{ whiteSpace:"pre-wrap", fontSize:"0.82rem", lineHeight:"1.8", color:"#d4dce8", margin:0, fontFamily:"'Courier New',monospace", minHeight:"600px" }}>{reporte}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}
