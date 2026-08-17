/**
 * @param {string[]} strs
 * @return {string}
 */
let longestCommonPrefix = (strs)=> {
    let prefix = strs[0];
    for (let index = 1; index < strs.length; index++) {
        const element = strs[index];
        
        while (!element.startsWith(prefix)){
            prefix = prefix.slice(0, prefix.length - 1)
        }
    }
    console.log(prefix);
    return prefix
    
};
const str = ["flower","flow","flight"]
longestCommonPrefix(str)
