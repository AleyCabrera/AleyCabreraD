import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, test, vi } from "vitest";
import NavidadIntro from "./NavidadIntro";

describe("NavidadIntro", () => {
  beforeEach(() => {
    sessionStorage.clear();
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }))
    );
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
  });

  test("intenta reproducir el video con sonido y solo muestra el botón de cerrar", () => {
    render(<NavidadIntro expiresAfter="2099-01-07T00:00:00-05:00" />);

    const video = document.querySelector("video");
    expect(video?.muted).toBe(false);
    expect(video?.autoplay).toBe(true);
    expect(screen.getAllByRole("button")).toHaveLength(1);
    expect(screen.getByRole("button", { name: "Cerrar saludo de Navidad" })).toBeInTheDocument();
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1);
  });
});
