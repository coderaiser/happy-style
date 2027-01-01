import {createTypeChecker} from '@putout/type-checker';

const hasOperatorCallee = (node) => node.callee.name === 'operator';

export const isOperator = createTypeChecker([
    ['-: node -> !CallExpression'],
    ['+: node ->', hasOperatorCallee],
]);
