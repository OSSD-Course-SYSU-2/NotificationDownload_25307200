# Windmill Mini Game

### Introduction

Learn how to implement the animation effect of adjusting the size and rotational speed of the windmill using the **Slider** component. This sample also includes weather switching, combo system, and special effects. Example:

![](screenshots/device/slider_EN.gif)

### Concepts

- Text: a component used to display a piece of text.
- Image: a component used to render and display images.
- Slider: a component used to quickly adjust settings, such as the volume and brightness.
- Stack: a stack layout component used to achieve layered glow effects.

### Permissions

N/A

### How to Use

1. **Windmill Control**
   - Drag the scroll bar to adjust the rotational speed of the windmill.
   - Drag the scroll bar to adjust the size of the windmill.

2. **Weather Switching**
   - Click "Day", "Dusk", or "Night" buttons to switch between different background themes.

3. **Combo System**
   - Click the windmill to increase combo count and score.
   - Score = Combo × 2, with no upper limit.
   - Combo resets if no click within 1 second.

4. **Special Effects**
   - **10 Combo**: Golden glow appears around the windmill.
   - **50 Combo**: Red glow is added (stacked with golden glow).
   - **100 Score**: Triggers full-screen confetti celebration effect.

### Constraints

1. The sample is only supported on Huawei phones with standard systems.
2. HarmonyOS: HarmonyOS 5.0.5 Release or later.
3. DevEco Studio: DevEco Studio 6.0.2 Release or later.
4. HarmonyOS SDK: HarmonyOS 6.0.2 Release SDK or later.
