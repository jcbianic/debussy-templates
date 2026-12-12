# Variant `contrat`

What a service must provide: data expected, actions, errors.

## Section added to the base template

- `## Contrat`: the data, the actions and the errors, one entry each.

## Files

An optional schema, committed and linked frozen. No image: the body of a contract holds none.

## Receivers

One `[[envoi]]`, one login.

## Example body

```markdown
Suite de acme/shop#13

## Remis (v1)
The order contract.

## Décisions
Amounts are integers in cents.

## Contrat
- Action: create an order. Data: lines, address. Errors: `EMPTY_CART`, `UNKNOWN_SKU`.

## Fichiers
- [schema](https://github.com/acme/shop/blob/0123abc/contract/order.json)

## Hors périmètre
Refunds.

Remise carte-43 v1 → @provider
```
