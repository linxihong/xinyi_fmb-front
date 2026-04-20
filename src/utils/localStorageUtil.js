/**  
 * 删除除了指定项之外的所有localStorage项  
 * @param {string[]} itemsToKeep - 需要保留的localStorage项的名称数组  
 */  
export function clearLocalStorageExcept(itemToKeep) {  
    for (let i = localStorage.length - 1; i >= 0; i--) { // 注意反向迭代，避免索引问题  
        const key = localStorage.key(i);  
        if (!itemToKeep.includes(key)) { // 检查当前key是否在要保留的列表中  
            localStorage.removeItem(key); // 如果不在，则删除  
        }  
    }  
}