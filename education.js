/* Education Module
   Provides educational tooltips, strategy suggestions, and explanations of AI behavior.
*/

// Function to generate tooltips based on player strategy
function provideStrategyFeedback(strategy, gameState) {
    const { units } = gameState;
    let feedback = '';

    switch (strategy.toLowerCase()) {
        case 'aggressive':
            feedback = `Aggressive strategy chosen. Units will prioritize energy gain and may sacrifice stability.`;
            break;
        case 'defensive':
            feedback = `Defensive strategy chosen. Units will prioritize energy preservation and minimize risk.`;
            break;
        case 'balanced':
            feedback = `Balanced strategy chosen. Units will aim for a steady energy gain while maintaining stability.`;
            break;
        default:
            feedback = `Neutral or undefined strategy chosen. Units will behave in a default adaptive manner.`;
            break;
    }

    return feedback;
}

// Function to explain AI behavior dynamically
function explainAIBehavior(gameState) {
    const analysis = analyzeBehavior(gameState.units); // Function defined in ai-evolution.js

    const explanation = `
        <p>AI Behavior Analysis:</p>
        <ul>
            <li>Number of aggressive units: ${analysis.aggressiveCount}</li>
            <li>Number of defensive units: ${analysis.defensiveCount}</li>
            <li>Number of balanced units: ${analysis.balancedCount}</li>
            <li>Total units: ${analysis.totalUnits}</li>
        </ul>
    `;

    return explanation;
}

// Function to create and display educational tooltips dynamically
function createTooltip(message, targetElementId) {
    const targetElement = document.getElementById(targetElementId);

    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.innerHTML = message;

    // Apply styles
    tooltip.style.position = 'absolute';
    tooltip.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
    tooltip.style.color = '#ffffff';
    tooltip.style.padding = '10px';
    tooltip.style.borderRadius = '5px';
    tooltip.style.boxShadow = '0 0 5px rgba(0, 255, 204, 0.5)';

    // Position tooltip relative to target element
    const rect = targetElement.getBoundingClientRect();
    tooltip.style.top = `${rect.top + window.scrollY + rect.height}px`;
    tooltip.style.left = `${rect.left + window.scrollX}px`;

    // Add the tooltip to the body
    document.body.appendChild(tooltip);

    // Remove tooltip after a delay
    setTimeout(() => {
        tooltip.remove();
    }, 3000);
}

// Function to provide strategy suggestions based on current unit behaviors
function suggestStrategies(gameState) {
    const analysis = analyzeBehavior(gameState.units); // Function defined in ai-evolution.js

    let suggestion = '';

    if (analysis.aggressiveCount > analysis.defensiveCount && analysis.aggressiveCount > analysis.balancedCount) {
        suggestion = `Consider switching to a defensive or balanced strategy to stabilize unit energy levels.`;
    } else if (analysis.defensiveCount > analysis.aggressiveCount && analysis.defensiveCount > analysis.balancedCount) {
        suggestion = `Consider adopting an aggressive strategy to increase unit energy gain.`;
    } else if (analysis.balancedCount > analysis.aggressiveCount && analysis.balancedCount > analysis.defensiveCount) {
        suggestion = `Balanced strategy is working well. Continue monitoring AI unit behaviors.`;
    } else {
        suggestion = `Unit behaviors are evenly distributed. Experiment with different strategies to influence AI evolution.`;
    }

    return suggestion;
}

// Export functions to be used in other scripts
// Note: This is for documentation purposes; actual script is loaded via HTML script tags
// export { provideStrategyFeedback, explainAIBehavior, createTooltip, suggestStrategies };