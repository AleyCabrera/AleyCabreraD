import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test } from "vitest";
import { Header } from "./Header";

describe("Header", () => {
  test("la marca enlaza a # y la navegación usa anclas correctas", () => {
    render(<Header />);

    const brand = screen.getByRole("link", { name: /aley cabrera/i });
    expect(brand).toHaveAttribute("href", "#");

    expect(screen.getByRole("link", { name: "Sobre mí" })).toHaveAttribute("href", "#sobre-mi");
    expect(screen.getByRole("link", { name: "Experiencia" })).toHaveAttribute("href", "#experiencia");
    expect(screen.getByRole("link", { name: "Proyectos" })).toHaveAttribute("href", "#proyectos");
    expect(screen.getByRole("link", { name: "Contacto" })).toHaveAttribute("href", "#contacto");
  });

  test("abre el menú móvil y lo cierra al pulsar un enlace", async () => {
    const user = userEvent.setup();
    render(<Header />);

    await user.click(screen.getByRole("button", { name: "Abrir menú" }));

    expect(screen.getByRole("button", { name: "Cerrar menú" })).toHaveAttribute(
      "aria-expanded",
      "true"
    );

    const mobileLink = screen.getByRole("link", { name: "Sobre mí" });
    expect(mobileLink).toBeInTheDocument();

    await user.click(mobileLink);

    expect(screen.queryByRole("button", { name: "Cerrar menú" })).not.toBeInTheDocument();
  });
});