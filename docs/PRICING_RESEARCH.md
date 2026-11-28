# Countertop pricing research and assumptions

Research checked on November 27, 2026. The calculator uses US dollars because the starter assignment and this prototype's quote UI use USD. These are transparent demonstration assumptions, not supplier quotes or a promise of local market pricing.

## What the research suggests

- Square footage is a common starting point. The Home Depot estimation worksheet asks the customer to calculate square footage, multiply it by the selected surface's square-foot retail price, and then review the layout and options with a designer. It also illustrates rectangle, L and U layouts.
- The same worksheet describes a basic package that may include inspection/template, delivery/normal installation, up to four faucet holes and one sink or cooktop cutout. It lists radius corners, additional cutouts, undermount sinks, removal and plumbing/electrical work as options that can cost extra. This is why the prototype labels its base rate and add-ons explicitly rather than pretending every shop bundles the same items.
- Stonify's fabricator-focused pricing guide describes square-foot pricing for the finished top, with edges and backsplash priced per linear foot and cutouts priced per piece. It also says material rates should account for slab yield, fabrication, installation and margin.
- Stonify's add-on guide describes edge upgrades per linear foot, sink/cooktop cutouts per cutout, and waterfall work per end/panel rather than as an ordinary perimeter edge.

## Prototype pricing model

| Component | Prototype rule | Demo rate |
|---|---|---:|
| Installed base | Net drawn area × material rate; assumed to include stone, standard fabrication, standard eased edge and normal installation | Granite $80/sq ft; Quartz $95/sq ft; Marble $135/sq ft |
| Bullnose upgrade | Outline length × upgrade rate | $15/linear ft |
| Beveled upgrade | Outline length × upgrade rate | $8/linear ft |
| Standard/eased edge | Included in installed base | $0 |
| Waterfall | Per waterfall end panel, not per linear foot | $1,250/end |
| Sink cutout | First standard cutout included in base; each additional cutout | $180 each additional cutout |
| Corner finish | Number of polygon corners × shop-configurable finish rate | Eased $0; rounded $8/corner; mitered $18/corner |

The installed base rates are illustrative points within published broad US installed-price ranges: granite $40–$100/sq ft, engineered quartz $50–$150/sq ft and marble $75–$250/sq ft. The waterfall and sink assumptions are likewise illustrative mid-range values from published add-on ranges. Rounded and mitered corner surcharges are explicit prototype assumptions, not a claim that every shop charges per corner.

## Important limitations

- Edge-upgrade length currently uses the complete polygon outline as a conservative proxy. A production estimator should let the user mark which segments are exposed and charge only those segments; wall edges should not be billed as finished edges.
- The geometry is a 2D conceptual top view. It does not calculate slab nesting/yield, thickness, seams, vein matching, backsplash, overhang supports, cutout templates, site access, demolition, plumbing or tax.
- The base rate assumes standard fabrication and normal installation, but the exact bundle varies by fabricator. This prototype includes one standard sink cutout in the base, following the Home Depot worksheet example; each additional cutout is itemized. Some shops may include different cutouts or charge for the first one.
- The corner surcharge is illustrative. Actual corner radius, inside-corner fabrication and edge treatment must be reviewed by a fabricator.
- The estimate is not a fabrication drawing, contract or final customer quote. Confirm dimensions on site and replace demo rates with the shop's actual price book.

## Sources

1. The Home Depot, [Countertop Project Estimation Worksheet (PDF)](https://www.homedepot.com/hdus/en_US/DTCCOM/HomePage/Categories/Kitchen/Countertops/Docs/Countertop-Project-Estimation-Sheet.pdf) — square-foot calculation, sample layouts, basic inclusions and project options.
2. Stonify, [Countertop pricing methods](https://www.stonify.io/resources/industry-knowledge/pricing-methods) — square-foot, linear-foot and per-piece pricing logic and slab-yield considerations.
3. Stonify, [How to price countertop add-ons](https://www.stonify.io/resources/industry-knowledge/pricing-add-ons) — edge, cutout and waterfall charging units and broad 2026 US ranges.
4. Stonify, [Countertop cost by material](https://www.stonify.io/resources/industry-knowledge/cost-by-material) — broad installed-price ranges by material.

These sources describe US pricing. They do not establish Nagpur/India supplier pricing; the app keeps the currency and rates configurable for a real shop.
