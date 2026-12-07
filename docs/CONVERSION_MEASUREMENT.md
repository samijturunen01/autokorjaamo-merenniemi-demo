# Conversion measurement – Autokorjaamo Merenniemi

Nothing is tracked in the demo: `track()` is a no-op without production mode, an analytics ID and visitor consent. No lab speed baseline was measured for the demo (Prompt §15); real visitors' speed can be followed after launch.

## Primary metric

Phone calls started from the site (`phone_click`), split by location (hero, header, mobile bar, service pages, CTA band). A click is a micro-conversion, not a booking.

## Secondary metrics

| Event | Fired by | Meaning |
|---|---|---|
| `phone_click` | every `PhoneLink` (`location`) | Call intent |
| `cta_click` (`label: inquiry_form`) | "Kysy aikaa tai hinta-arviota" links | Interest in the form |
| `form_start` / `form_submit_success` | inquiry form (core) | Qualified written inquiry (success only with a real backend) |
| `service_interest` | home vehicle selector | Which vehicle/service draws interest |
| `directions_click` | directions links | Visit intent |
| `map_load` | click-to-load map | Location interest |

Distinguish: micro-conversions (clicks) → qualified inquiries (form messages, calls answered) → confirmed bookings (in the workshop's calendar) → revenue. Only the first two are measurable on the site; ask the owner to note "where did you find us" for calls.

## Implementation requirements (production)

- GA4 or a privacy-friendly alternative via the starter's analytics provider, loaded only after consent; no personal data in events (the sanitiser strips it).
- Google Business Profile insights (calls, direction requests) as a parallel baseline – the listing has no website link today, so adding it is the first step.

## Baseline

None from the old site (no analytics known). Baseline = first 4–8 weeks after launch.

## Future optimisation

Hero headline and CTA wording, form completion rate, mobile call bar usage, VW page performance, whether showing the rating helps or hurts.
