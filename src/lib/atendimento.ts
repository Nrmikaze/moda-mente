export const atendimento = {
  online: { horasDisponiveis: 24, canal: "WhatsApp" },
  presencial: [
    { dias: "Segunda a sexta", abertura: "13:00", fechamento: "18:00" },
    { dias: "Sábado e domingo", abertura: "10:00", fechamento: "18:30" },
  ],
};

export function horarioLegivel(horario: string) {
  const [hora, minutos] = horario.split(":");
  return `${Number(hora)}h${minutos === "00" ? "" : minutos}`;
}