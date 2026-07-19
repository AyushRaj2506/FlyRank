# FlyRank Settings Feature: Workflow & AI Prompting Comparison

For this assignment, I built a user settings feature for the FlyRank project using two completely different AI prompting strategies to see how much the input quality affects the final code. 

### Round 1: The Vague Approach (`feature/vague-settings`)
I started by just asking the AI to "build a user settings form." I didn't specify the tech stack, our environment, or any validation constraints. The result was honestly a mess. 

The biggest mistake the AI made was hallucinating a completely different tech stack. Even though FlyRank is currently configured as a backend Node.js and TypeScript project, the AI assumed I wanted a frontend React component. It generated a `.tsx` file utilizing JSX and `useState`. As soon as I pasted the code in, my editor lit up with module resolution errors (like `Cannot find module 'react'`) because those dependencies aren't even installed in our project. 

On top of the environment mismatch, it was lazy with TypeScript. It defaulted to using the `any` type for event handlers, completely bypassing TypeScript's safety features, and it included absolutely zero logic to validate the user's input. The review effort for this branch would be massive—I would essentially have to delete the file and start over to make it usable.

### Round 2: The Precise Approach (`feature/precise-settings`)
For the second branch, I changed tactics and gave the AI a highly constrained engineering prompt. I explicitly told it that we were in a pure Node.js/TypeScript environment (strictly no React) and told it to build a backend validation module instead of a UI. I required an explicit `UserSettingsInput` interface and mapped out exact validation rules, like requiring passwords to be at least 8 characters with numbers and special characters. Finally, I required it to write a test suite using Node's native `assert` module.

The difference was night and day. The AI generated a clean, strictly typed file with no missing dependencies. Because I mandated a testing step, I was able to run the code in my terminal right away and prove that it correctly caught invalid emails and weak passwords. 

### Takeaways
This exercise proved that letting the AI guess your context leads to broken, unverified code. The vague prompt produced a file that I couldn't even compile, let alone explain or debug easily. The precise prompt took a bit more effort to write, but it generated a robust, test-backed module that required almost zero debugging. Going forward, I've updated our `.cursorrules` to strictly enforce our Node.js environment and mandate typing so we don't run into these React hallucinations again.