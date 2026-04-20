// src/utils/index.js  
export function getButtonStyle(colorStyle, defaultClass) {  
    if (colorStyle === 'light') {  
      // 假设你有一个映射关系，'light' 对应特定的类名  
      // 这里可以根据你的需要调整  
      return `dialog-btn-${defaultClass}`;  
    }  
    // 如果不是 'light'，则返回默认的类名（如果有的话）  
    return '';  
  }