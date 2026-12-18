import assert from "node:assert/strict";
import test from "node:test";
import { advice } from "../components/studio/advice.ts";
import {
  getProfile,
  prompts,
  profileKey,
  serviceGroups,
  timing,
} from "../components/studio/profiles.ts";
import { guides, offers, selection } from "../components/studio/catalog.ts";

test("cada servicio ofrece preguntas y recomendaciones válidas para todo su alcance", () => {
  const ids = Object.values(serviceGroups).flat();
  assert.equal(new Set(ids).size, 16);
  for (const id of [
    ...ids,
    ...Object.keys(guides),
    "el-pampa-hogar",
    "raisa-joyas",
    "almat",
    "exelsia",
  ]) {
    const key = profileKey(guides[id] ?? id);
    assert.ok(ids.includes(key));
    const [kind] = selection(key);
    assert.equal(kind, selection(id)[0]);
    const profile = getProfile(key);
    const fields = [...profile.fields, timing];
    for (const [label] of fields)
      assert.ok(prompts[label]?.endsWith("?"), label);
    for (const last of [false, true]) {
      const answers = Object.fromEntries(
        fields.map(([label, ...opts]) => [label, last ? opts.at(-1) : opts[0]]),
      );
      const [, , options, details] = offers[kind];
      for (const scope of options.keys()) {
        const [why, ask] = advice(
          kind,
          scope,
          answers,
          details[scope] ?? details[0],
        );
        assert.ok(why.length > 35 && ask.endsWith("?"), id);
        assert.doesNotMatch(why + ask, /undefined|null/);
      }
    }
  }
});
test("maquinaria distingue manuales, repuestos y soporte", () => {
  for (const [Posventa, expected] of [
    ["Manuales", /descargar el manual/],
    ["Repuestos por serie", /número de serie/],
    ["Asistencia técnica", /foto de la falla/],
  ]) {
    assert.match(
      advice("catalog", 0, { Posventa, Líneas: "Varias familias" }, "")[0],
      expected,
    );
  }
});
test("una migración pide datos de la plataforma y una tienda nueva pide el volumen del catálogo", () => {
  assert.match(
    advice("store", 0, { Inicio: "Migración de tienda" }, "")[1],
    /plataforma/,
  );
  assert.match(
    advice("store", 0, { Inicio: "Tienda nueva" }, "")[1],
    /variantes/,
  );
});

test("las consultas por productos a medida y materiales de obra se adaptan a la empresa", async () => {
  const { projectBriefs } = await import("../components/studio/profiles.ts");
  for (const [id, expected] of [["almat", /medidas/i], ["redmix", /retiro|retirar/i]]) {
    const brief = projectBriefs[id];
    assert.equal(brief.example, id);
    const values = Object.fromEntries(brief.fields.map(([key, first]) => {
      assert.ok(prompts[key]?.endsWith("?"), key);
      return [key, first];
    }));
    const [result, question] = advice(selection(id)[0], -1, values, brief.scope);
    assert.match(result, expected);
    assert.ok(question.endsWith("?"));
  }
});
