import assert from "node:assert/strict";
import { test } from "node:test";
import { SendContactMessage } from "@/application/usecases/SendContactMessage";
import { isContactMessage, type ContactMessage } from "@/domain/entities/ContactMessage";

const VALID: ContactMessage = { name: "Ana", email: "ana@example.com", message: "Olá!" };

test("isContactMessage aceita só objetos com os três campos em texto", () => {
  assert.equal(isContactMessage(VALID), true);
  for (const value of [null, undefined, "texto", 1, [], {}, { ...VALID, email: undefined }, { ...VALID, name: 1 }]) {
    assert.equal(isContactMessage(value), false, JSON.stringify(value));
  }
});

test("SendContactMessage entrega mensagem válida e devolve o resultado do gateway", async () => {
  const sent: ContactMessage[] = [];
  const useCase = new SendContactMessage({
    send: async (message) => {
      sent.push(message);
      return { success: false, code: "delivery_failed" };
    },
  });

  assert.deepEqual(await useCase.execute(VALID), { success: false, code: "delivery_failed" });
  assert.deepEqual(sent, [VALID]);
});

test("SendContactMessage barra mensagem inválida antes do gateway", async () => {
  const useCase = new SendContactMessage({ send: () => assert.fail("gateway não deveria ser chamado") });

  for (const invalid of [{ name: "  " }, { email: "" }, { email: "ana@example" }, { email: "a b@example.com" }, { message: "\n" }]) {
    const result = await useCase.execute({ ...VALID, ...invalid });
    assert.equal(result.success, false);
    assert.equal(result.code, "validation_error", JSON.stringify(invalid));
    assert.ok(result.error);
  }
});
