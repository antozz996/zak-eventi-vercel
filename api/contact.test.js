import { describe, expect, it } from "vitest";
import { buildContactEmail } from "./contact.js";

describe("buildContactEmail", () => {
  it("compone oggetto e testo con i campi compilati", () => {
    const email = buildContactEmail({ name: "Maria Rossi", phone: "353 319 8020", eventType: "Diciottesimo", guests: "80", email: "maria@example.com" });
    expect(email.subject).toBe("Nuova richiesta dal sito: Diciottesimo · Maria Rossi");
    expect(email.text).toContain("Telefono: 353 319 8020");
    expect(email.text).toContain("Invitati: 80");
    expect(email.text).not.toContain("Messaggio:");
    expect(email.replyTo).toBe("maria@example.com");
  });

  it("rifiuta richieste senza nome o con telefono non valido", () => {
    expect(buildContactEmail({ name: "", phone: "353 319 8020" })).toBeNull();
    expect(buildContactEmail({ name: "Maria", phone: "12" })).toBeNull();
  });

  it("taglia i campi troppo lunghi e toglie i caratteri di controllo", () => {
    const email = buildContactEmail({ name: "Maria\u0007 Rossi", phone: "3533198020", message: "x".repeat(3000) });
    expect(email.text).toContain("Nome e cognome: Maria Rossi");
    expect(email.text).toContain(`Messaggio: ${"x".repeat(1500)}`);
    expect(email.text).not.toContain("x".repeat(1501));
    expect(email.replyTo).toBeUndefined();
  });
});
