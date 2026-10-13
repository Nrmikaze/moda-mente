import { expect, test } from "bun:test";
import { atendimento } from "./atendimento";

test("atendimento online disponível 24h via WhatsApp", () => {
  expect(atendimento.online).toEqual({ horasDisponiveis: 24, canal: "WhatsApp" });
});

test("atendimento presencial segunda a sexta das 13h às 18h", () => {
  expect(atendimento.presencial[0]).toEqual({ dias: "Segunda a sexta", abertura: "13:00", fechamento: "18:00" });
});

test("atendimento presencial sábado e domingo das 10h às 18h30", () => {
  expect(atendimento.presencial[1]).toEqual({ dias: "Sábado e domingo", abertura: "10:00", fechamento: "18:30" });
});