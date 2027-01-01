import {createTypeChecker} from '@putout/type-checker';
import {blocks} from './blocks.js';

export const CallExpression = (path, printer) => {
    const {name} = path.node.callee;
    
    if (!blocks[name])
        throw Error(`${name} not supported yet`);
    
    if (hasLeadingComment(path.node))
        printer.write('\n');
    
    blocks[name](path, printer);
};

const hasLeadingComment = createTypeChecker([
    ['-: leadingComments -> -'],
    ['+: leadingComments.length', '>', 0],
]);
