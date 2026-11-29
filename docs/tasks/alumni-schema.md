# [I WRITE] Alumni schema

Add an `alumni` collection to `src/content.config.ts`.

Hints

- Copy the shape of `news`, and reuse the `markdown()` helper.
- The fields are the ones in `src/content/alumni/_example.md`.
- Use `z.strictObject`. `now` should be optional.

Checklist

- [ ] `alumni` is added to the `collections` export
- [ ] Rename `_example.md` to `example.md`, then `npm run build` passes
- [ ] Misspelling a field makes the build fail
- [ ] A year written as text makes the build fail
