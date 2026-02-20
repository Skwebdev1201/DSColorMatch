Below are the steps to get your plugin running. You can also find instructions at:

  https://www.figma.com/plugin-docs/plugin-quickstart-guide/

**DS Color Match** helps designers use existing design system colors instead of creating new ones. Enter any hex color and the plugin shows the closest matching token from your design system (using perceptual color difference, ΔE).

### Using the plugin
1. Run the plugin from Figma (Plugins → Development → DS Color Match).
2. Enter a hex code (e.g. `#3B82F6` or `3B82F6`).
3. Click **Find closest token** to see the best matches with token name, hex, and ΔE.
4. Use the suggested token in your design instead of adding a new color.

### Customizing color tokens
Edit `design-tokens.ts` to match your design system. Add or change entries in the `colorTokens` array:
- `name`: token name (e.g. `"primary.500"`, `"neutral.200"`).
- `hex`: hex value with or without `#`.

---

This plugin template uses TypeScript and NPM, two standard tools in creating JavaScript applications.

First, download Node.js which comes with NPM. This will allow you to install TypeScript and other
libraries. You can find the download link here:

  https://nodejs.org/en/download/

Next, install TypeScript using the command:

  npm install -g typescript

Finally, in the directory of your plugin, get the latest type definitions for the plugin API by running:

  npm install --save-dev @figma/plugin-typings

If you are familiar with JavaScript, TypeScript will look very familiar. In fact, valid JavaScript code
is already valid Typescript code.

TypeScript adds type annotations to variables. This allows code editors such as Visual Studio Code
to provide information about the Figma API while you are writing code, as well as help catch bugs
you previously didn't notice.

For more information, visit https://www.typescriptlang.org/

Using TypeScript requires a compiler to convert TypeScript (code.ts) into JavaScript (code.js)
for the browser to run.

We recommend writing TypeScript code using Visual Studio code:

1. Download Visual Studio Code if you haven't already: https://code.visualstudio.com/.
2. Open this directory in Visual Studio Code.
3. Compile TypeScript to JavaScript: Run the "Terminal > Run Build Task..." menu item,
    then select "npm: watch". You will have to do this again every time
    you reopen Visual Studio Code.

That's it! Visual Studio Code will regenerate the JavaScript file every time you save.
