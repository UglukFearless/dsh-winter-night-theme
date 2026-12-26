/**
 * Host half of the Winter Night theme bundle.
 *
 * The browser half owns rendering. This half declares the live (volatile)
 * Config that the standard settings machinery projects into the theme's form.
 * The row id `theme-winter-night` is the settings namespace the browser reads
 * with `ctx.configForms.get('theme-winter-night')`; every field updates in
 * place, so saving the form applies to the scene without a reload. Values
 * persist in the active profile's cordis.patch.yml through the config editor.
 */
import z from '@deepseek-ai/schemastery';

export const Config = z.object({
  snow: z.object({
    enabled: z.boolean().default(true)
      .description('Draw and simulate snow on the scene.')
      .volatile(),
    intensity: z.union(['rare', 'occasional', 'frequent', 'constant']).default('occasional')
      .description('Snowfall cadence: how long snowfalls and lulls last and how thin a lull gets. It does not change the flake count; the maximum is the capacity.')
      .volatile(),
    maxFlakes: z.number().min(1).max(720).step(1).default(360)
      .description('Maximum simultaneous flakes. This is the real capacity; there is no width-based cap.')
      .volatile(),
  }).description('Snowfall on the Web scene.'),

  aurora: z.object({
    enabled: z.boolean().default(true)
      .description('Show the northern lights.')
      .volatile(),
    interval: z.union(['constant', '2-3m', '5-8m', '12-18m']).default('2-3m')
      .description('Start-to-start interval mode: constant (always on), or a uniform random interval in 2–3, 5–8, or 12–18 minutes.')
      .volatile(),
    duration: z.number().min(24).max(180).step(1).default(60)
      .description('Visible event from rise start to fall end, in seconds. Rise and fall are fixed at 12 s each; the rest is the peak. Ignored while interval is constant.')
      .volatile(),
  }).description('Northern lights (aurora borealis).'),
});

/**
 * Install the settings presentation policy: the form lives on the bundle's
 * page in Plugins (`plugins.bundle.config`), so Settings must not generate a
 * second page from the schema. The theme itself is rendered by the Client
 * module, and runs even when the optional settings service is absent.
 * @param {import('@deepseek-ai/cordis').Context} ctx Host plugin context.
 */
export function apply(ctx) {
  ctx.inject(['settings'], (child) => {
    child.effect(() => child.settings.configure({ auto: false }, ctx.fiber));
  });
}
