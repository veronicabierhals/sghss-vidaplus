import { useRef, useState } from "react";

export default function Teleconsulta() {
  const videoRef = useRef<HTMLVideoElement|null>(null);
  const [stream, setStream] = useState<MediaStream|null>(null);

  const iniciar = async () => {
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      setStream(s);
      if(videoRef.current) videoRef.current.srcObject = s;
      await videoRef.current?.play();
      registrarAuditoria("iniciar_teleconsulta");
    } catch {
      alert("Não foi possível acessar câmera/microfone");
    }
  };

  const encerrar = () => {
    stream?.getTracks().forEach(t => t.stop());
    setStream(null);
    if(videoRef.current) videoRef.current.srcObject = null;
    registrarAuditoria("encerrar_teleconsulta");
  };

  const registrarAuditoria = (acao: string) => {
    const logs = JSON.parse(localStorage.getItem("sghss_auditoria") || "[]");
    logs.push({ acao, ts: new Date().toISOString() });
    localStorage.setItem("sgh
