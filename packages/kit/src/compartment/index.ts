// An entry in the game's addon menu (the numbered button by the minimap), in place of a minimap button each.
export interface CompartmentOptions {
  icon: string | number;
  title: string;
  /** Tooltip lines under the title, read on each hover. */
  lines?: (this: void) => string[];
  click: (this: void, button: string) => void;
}

interface Menu {
  RegisterAddon(entry: {
    text: string;
    icon: string | number;
    notCheckable: boolean;
    func: (this: void, data: unknown, input: { buttonName: string }) => void;
    funcOnEnter: (this: void, row: Frame) => void;
    funcOnLeave: (this: void) => void;
  }): void;
}

export function compartment(opts: CompartmentOptions): void {
  const menu = _G["AddonCompartmentFrame"] as Menu | undefined;
  menu?.RegisterAddon({
    text: opts.title,
    icon: opts.icon,
    notCheckable: true,
    func: (_data, input) => opts.click(input.buttonName),
    funcOnEnter: (row) => {
      GameTooltip.SetOwner(row, "ANCHOR_LEFT");
      GameTooltip.SetText(opts.title, 1, 1, 1, 1);
      for (const l of opts.lines?.() ?? []) GameTooltip.AddLine(l, 1, 0.82, 0, true);
      GameTooltip.Show();
    },
    funcOnLeave: () => GameTooltip.Hide(),
  });
}
