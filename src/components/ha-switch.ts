import Switch from "@home-assistant/webawesome/dist/components/switch/switch";
import { css, type CSSResultGroup, type PropertyValues } from "lit";
import { customElement, property } from "lit/decorators";
import { forwardHaptic } from "../data/haptics";

/**
 * Home Assistant switch component
 *
 * @element ha-switch
 * @extends {Switch}
 *
 * @summary
 * A toggle switch component supporting Home Assistant theming, based on the webawesome switch.
 * Represents two states: on and off.
 *
 * @cssprop --ha-switch-size - The size of the switch track height. Defaults to `14px`.
 * @cssprop --ha-switch-thumb-size - The size of the thumb. Defaults to `20px`.
 * @cssprop --ha-switch-width - The width of the switch track. Defaults to `36px`.
 * @cssprop --ha-switch-background-color - Background color of the unchecked track.
 * @cssprop --ha-switch-thumb-background-color - Background color of the unchecked thumb.
 * @cssprop --ha-switch-background-color-hover - Background color of the unchecked track on hover.
 * @cssprop --ha-switch-thumb-background-color-hover - Background color of the unchecked thumb on hover.
 * @cssprop --ha-switch-checked-background-color - Background color of the checked track.
 * @cssprop --ha-switch-checked-thumb-background-color - Background color of the checked thumb.
 * @cssprop --ha-switch-checked-background-color-hover - Background color of the checked track on hover.
 * @cssprop --ha-switch-checked-thumb-background-color-hover - Background color of the checked thumb on hover.
 * @cssprop --ha-switch-border-color - Border color of the unchecked track.
 * @cssprop --ha-switch-thumb-border-color - Border color of the unchecked thumb.
 * @cssprop --ha-switch-thumb-border-color-hover - Border color of the unchecked thumb on hover.
 * @cssprop --ha-switch-checked-border-color - Border color of the checked track.
 * @cssprop --ha-switch-checked-thumb-border-color - Border color of the checked thumb.
 * @cssprop --ha-switch-checked-border-color-hover - Border color of the checked track on hover.
 * @cssprop --ha-switch-checked-thumb-border-color-hover - Border color of the checked thumb on hover.
 * @cssprop --ha-switch-thumb-box-shadow - The box shadow of the thumb. Defaults to `var(--ha-box-shadow-s)`.
 * @cssprop --ha-switch-disabled-opacity - Opacity of the switch when disabled. Defaults to `0.2`.
 * @cssprop --ha-switch-min-touch-size - Minimum touch target size around the switch. Defaults to `40px`.
 * @cssprop --ha-switch-required-marker - The marker shown after the label for required fields. Defaults to `"*"`.
 * @cssprop --ha-switch-required-marker-offset - Offset of the required marker. Defaults to `0.1rem`.
 *
 * @attr {boolean} checked - The checked state of the switch.
 * @attr {boolean} disabled - Disables the switch and prevents user interaction.
 * @attr {boolean} required - Makes the switch a required field.
 * @attr {boolean} haptic - Enables haptic vibration on toggle. Only use when the new state is applied immediately (not when a save action is required).
 */
@customElement("ha-switch")
export class HaSwitch extends Switch {
  /**
   * Enables haptic vibration on toggle.
   * Only set to true if the new value of the switch is applied right away when toggling.
   * Do not add haptic when a user is required to press save.
   */
  @property({ type: Boolean }) public haptic = false;

  public updated(changedProperties: PropertyValues<this>) {
    super.updated(changedProperties);
    if (changedProperties.has("haptic")) {
      if (this.haptic) {
        this.addEventListener("change", this._forwardHaptic);
      } else {
        this.removeEventListener("change", this._forwardHaptic);
      }
    }
  }

  public disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener("change", this._forwardHaptic);
  }

  private _forwardHaptic = () => {
    forwardHaptic(this, "light");
  };

  static get styles(): CSSResultGroup {
    return [
      Switch.styles,
      css`
        :host {
          --wa-form-control-toggle-size: var(--ha-switch-size, 14px);
          --wa-form-control-required-content: var(
            --ha-switch-required-marker,
            var(--ha-input-required-marker, "*")
          );
          --wa-form-control-required-content-offset: var(
            --ha-switch-required-marker-offset,
            0.1rem
          );
          --thumb-size: var(--ha-switch-thumb-size, 20px);
          --width: var(--ha-switch-width, 36px);
          --height: var(--wa-form-control-toggle-size);
        }

        label {
          position: relative;
          /* min-height so a wrapping or multi-line label grows the host */
          min-height: max(
            var(--thumb-size),
            var(--wa-form-control-toggle-size)
          );
        }
        label::before {
          content: "";
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 100%;
          height: 100%;
          min-width: var(--ha-switch-min-touch-size, 40px);
          min-height: var(--ha-switch-min-touch-size, 40px);
        }
        label.disabled::before {
          pointer-events: none;
        }

        .switch {
          background-color: var(
            --ha-switch-background-color,
            var(--switch-unchecked-track-color, rgba(0, 0, 0, 0.38))
          );
          border-color: var(--ha-switch-border-color, transparent);
          border-width: 0;
          overflow: visible;
          transition-duration: 90ms;
          transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
        }
        label:not(.disabled):hover .switch,
        label:not(.disabled) .input:focus-visible ~ .switch {
          background-color: var(
            --ha-switch-background-color-hover,
            var(
              --ha-switch-background-color,
              var(--switch-unchecked-track-color, rgba(0, 0, 0, 0.38))
            )
          );
          border-color: var(--ha-switch-border-color-hover, transparent);
          border-width: 0;
        }
        .checked .switch {
          background-color: var(
            --ha-switch-checked-background-color,
            var(
              --switch-checked-track-color,
              rgba(var(--rgb-primary-color, 3, 169, 244), 0.54)
            )
          );
          border-color: var(--ha-switch-checked-border-color, transparent);
          border-width: 0;
        }
        label:not(.disabled).checked:hover .switch,
        label:not(.disabled).checked .input:focus-visible ~ .switch {
          background-color: var(
            --ha-switch-checked-background-color-hover,
            var(
              --ha-switch-checked-background-color,
              var(
                --switch-checked-track-color,
                rgba(var(--rgb-primary-color, 3, 169, 244), 0.54)
              )
            )
          );
          border-color: var(
            --ha-switch-checked-border-color-hover,
            var(
              --ha-switch-checked-border-color,
              transparent
            )
          );
          border-width: 0;
        }

        .switch .thumb {
          background-color: var(
            --ha-switch-thumb-background-color,
            var(--switch-unchecked-button-color, #fafafa)
          );
          border-color: var(--ha-switch-thumb-border-color, transparent);
          border-width: 0;
          box-shadow: var(
            --ha-switch-thumb-box-shadow,
            0 3px 1px -2px rgba(0, 0, 0, 0.2),
            0 2px 2px 0 rgba(0, 0, 0, 0.14),
            0 1px 5px 0 rgba(0, 0, 0, 0.12)
          );
        }
        label:not(.disabled):hover .switch .thumb,
        label:not(.disabled) .input:focus-visible ~ .switch .thumb {
          background-color: var(
            --ha-switch-thumb-background-color-hover,
            var(
              --ha-switch-thumb-background-color,
              var(--switch-unchecked-button-color, #fafafa)
            )
          );
          border-color: var(
            --ha-switch-thumb-border-color-hover,
            var(
              --ha-switch-thumb-border-color,
              transparent
            )
          );
          border-width: 0;
        }
        .checked .switch .thumb {
          background-color: var(
            --ha-switch-checked-thumb-background-color,
            var(
              --switch-checked-button-color,
              var(--primary-color, #03a9f4)
            )
          );
          border-color: var(
            --ha-switch-checked-thumb-border-color,
            transparent
          );
          border-width: 0;
        }
        label:not(.disabled).checked:hover .switch .thumb,
        label:not(.disabled).checked .input:focus-visible ~ .switch .thumb {
          background-color: var(
            --ha-switch-checked-thumb-background-color-hover,
            var(
              --ha-switch-checked-thumb-background-color,
              var(
                --switch-checked-button-color,
                var(--primary-color, #03a9f4)
              )
            )
          );
          border-color: var(
            --ha-switch-checked-thumb-border-color-hover,
            var(
              --ha-switch-checked-thumb-border-color,
              transparent
            )
          );
          border-width: 0;
        }

        label.disabled {
          opacity: var(--ha-switch-disabled-opacity, 0.38);
          cursor: not-allowed;
        }
        /* Dim only the control, so a slotted label stays legible */
        label.disabled .switch {
          opacity: var(--ha-switch-disabled-opacity, 0.3);
        }
        label.disabled [part~="label"] {
          color: var(--disabled-text-color);
        }

        /* Focus */
        label:not(.disabled) .input:focus-visible ~ .switch {
          outline: none;
        }
        label:not(.disabled) .input:focus-visible ~ .switch .thumb {
          box-shadow:
            0 0 0 10px rgba(var(--rgb-primary-color, 3, 169, 244), 0.12),
            var(
              --ha-switch-thumb-box-shadow,
              0 3px 1px -2px rgba(0, 0, 0, 0.2),
              0 2px 2px 0 rgba(0, 0, 0, 0.14),
              0 1px 5px 0 rgba(0, 0, 0, 0.12)
            );
        }

        :host(:empty) slot.label {
          display: none;
        }
      `,
    ];
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "ha-switch": HaSwitch;
  }
}
