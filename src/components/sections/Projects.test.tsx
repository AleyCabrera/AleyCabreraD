// src/components/sections/Projects.test.tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test } from "vitest";
import { Projects } from "./Projects";

describe("Projects", () => {
  test("renderiza los 4 proyectos por defecto", () => {
    render(<Projects />);
    expect(screen.getByText("Portal de clientes y pasarela de pagos")).toBeInTheDocument();
    expect(screen.getByText("NexusTrack IoT")).toBeInTheDocument();
    expect(screen.getByText("Agente RAG con IA generativa")).toBeInTheDocument();
    expect(screen.getByText("Quorum360")).toBeInTheDocument();
  });

  test("filtra a proyectos personales al pulsar 'Personal'", async () => {
    const user = userEvent.setup();
    render(<Projects />);
    await user.click(screen.getByRole("button", { name: "Personal" }));
    expect(screen.getByText("NexusTrack IoT")).toBeInTheDocument();
    expect(screen.getByText("Agente RAG con IA generativa")).toBeInTheDocument();
    expect(screen.queryByText("Quorum360")).not.toBeInTheDocument();
    expect(
      screen.queryByText("Portal de clientes y pasarela de pagos")
    ).not.toBeInTheDocument();
  });

  test("filtra a proyectos de cliente real al pulsar 'Cliente real'", async () => {
    const user = userEvent.setup();
    render(<Projects />);
    await user.click(screen.getByRole("button", { name: "Cliente real" }));
    expect(screen.getByText("Portal de clientes y pasarela de pagos")).toBeInTheDocument();
    expect(screen.queryByText("NexusTrack IoT")).not.toBeInTheDocument();
  });

  test("filtra a proyectos académicos al pulsar 'Académico'", async () => {
    const user = userEvent.setup();
    render(<Projects />);
    await user.click(screen.getByRole("button", { name: "Académico" }));
    expect(screen.getByText("Quorum360")).toBeInTheDocument();
    expect(screen.queryByText("NexusTrack IoT")).not.toBeInTheDocument();
  });
});