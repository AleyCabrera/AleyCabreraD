import { render, screen, fireEvent, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import NavidadIntro from "./NavidadIntro";

const STORAGE_KEY = "ac_navidad_2026_visto";

describe("NavidadIntro", () => {
  beforeEach(() => {
    sessionStorage.clear();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("muestra el overlay 'Toca para ver el saludo' al montar", () => {
    render(<NavidadIntro />);

    const startBtn = screen.getByRole("button", {
      name: /Reproducir saludo de Navidad con sonido/i,
    });
    expect(startBtn).toBeInTheDocument();

    // El botón de cerrar debe estar visible (fix del bug 1)
    const closeBtn = screen.getByRole("button", {
      name: /Cerrar saludo de Navidad/i,
    });
    expect(closeBtn).toBeInTheDocument();
  });

  it("al tocar el overlay inicia el video con sonido", async () => {
    const playMock = vi.fn().mockResolvedValue(undefined);
    vi.spyOn(window.HTMLMediaElement.prototype, "play").mockImplementation(playMock);

    render(<NavidadIntro />);

    const startBtn = screen.getByRole("button", {
      name: /Reproducir saludo de Navidad con sonido/i,
    });

    await act(async () => {
      fireEvent.click(startBtn);
    });

    expect(playMock).toHaveBeenCalledTimes(1);

    const video = document.querySelector("video");
    expect(video?.muted).toBe(false);

    // El overlay desapareció
    expect(
      screen.queryByRole("button", {
        name: /Reproducir saludo de Navidad con sonido/i,
      }),
    ).not.toBeInTheDocument();
  });

  it("hace fallback a muteado si play() con sonido es bloqueado", async () => {
    const playMock = vi
      .fn()
      .mockRejectedValueOnce(
        Object.assign(new Error("blocked"), { name: "NotAllowedError" }),
      )
      .mockResolvedValueOnce(undefined);

    vi.spyOn(window.HTMLMediaElement.prototype, "play").mockImplementation(playMock);

    render(<NavidadIntro />);

    const startBtn = screen.getByRole("button", {
      name: /Reproducir saludo de Navidad con sonido/i,
    });

    await act(async () => {
      fireEvent.click(startBtn);
    });

    expect(playMock).toHaveBeenCalledTimes(2);

    const video = document.querySelector("video");
    expect(video?.muted).toBe(true);
  });

  it("se cierra al hacer clic en el botón X", async () => {
    const playMock = vi.fn().mockResolvedValue(undefined);
    vi.spyOn(window.HTMLMediaElement.prototype, "play").mockImplementation(playMock);

    render(<NavidadIntro />);

    const closeBtn = screen.getByRole("button", {
      name: /Cerrar saludo de Navidad/i,
    });

    await act(async () => {
      fireEvent.click(closeBtn);
      vi.advanceTimersByTime(600); // avanzar el setTimeout del fade
    });

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(sessionStorage.getItem(STORAGE_KEY)).toBe("1");
  });

  it("se cierra al presionar Escape", async () => {
    render(<NavidadIntro />);

    expect(screen.getByRole("dialog")).toBeInTheDocument();

    await act(async () => {
      fireEvent.keyDown(document, { key: "Escape" });
      vi.advanceTimersByTime(600);
    });

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("no se muestra si la fecha ya pasó", () => {
    render(<NavidadIntro expiresAfter="2020-01-01T00:00:00-05:00" />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("no se muestra si ya fue visto en esta sesión", () => {
    sessionStorage.setItem(STORAGE_KEY, "1");
    render(<NavidadIntro />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});