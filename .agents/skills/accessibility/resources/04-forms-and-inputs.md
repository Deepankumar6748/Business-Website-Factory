---
purpose: Accessible form layouts, validation messages, and input tags.
use_when:
  - Building contact forms or lead generation inputs
related_rules:
  - 02-accessibility.md
  - 05-security.md
---

# Forms and Inputs

## Form Accessibility Core

1. **Explicit Labels**: Every input element must have a corresponding `<label>` tag linked via `for` and `id` attributes:

```html
<label for="contact-email">Email Address</label>
<input type="email" id="contact-email" name="email" required />
```

2. **Required Fields**: Tag required fields with `required` and `aria-required="true"`.
3. **Error Messaging**: Associate error validation messages with their target input fields using `aria-describedby`:

```html
<input type="text" id="username" aria-describedby="username-error" />
<span id="username-error" role="alert">Please enter your name.</span>
```
