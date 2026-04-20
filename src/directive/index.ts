import useStore from "@/store";
import { Directive, DirectiveBinding } from "vue";

/**
 * 按钮权限校验
 */
const vHasPerm: Directive = {
  mounted(el: HTMLElement, binding: DirectiveBinding) {
    // 「超级管理员」拥有所有的按钮权限
    const { app } = useStore();
    // const roles = app.roles;
    // if (roles.includes('ROOT')) {
    //   return true;
    // }
    // 「其他角色」按钮权限校验
    const { value } = binding;
    if (value) {
      const requiredPerms = value; // DOM绑定需要的按钮权限标识
      const hasPerm = app.buttons?.some((btn) => {
        return requiredPerms.includes(btn);
      });
      if (!hasPerm) {
 el.parentNode && el.parentNode.removeChild(el);
      }
    } else {
      throw new Error("need perms! Like v-has-perm=\"['sys:user:add','sys:user:edit']\"");
    }
  },
};

///   权限校验(可用)
// const checkPermission = (requiredPerms: string | any[], permissions: any[]) => {
//   return permissions.some((btn) => requiredPerms.includes(btn));
// };

// const vHasPerm = {
//   mounted(el: HTMLElement, binding: DirectiveBinding) {
//     const { value } = binding;
//     if (!value) {
//       throw new Error("need perms! Like v-has-perm=\"['sys:user:add','sys:user:edit']\"");
//     }
//     const requiredPerms = value; // DOM绑定需要的按钮权限标识
//     let hasPerm = false;
//     // 尝试从localStorage获取权限数据
//     const permissionsString = localStorage.getItem('permissionButtton');
//     console.log("permissionsString",permissionsString)
//     const permissionsFromStorage = permissionsString ? JSON.parse(permissionsString) : null;
//     const { app } = useStore();
//     // 检查localStorage中的权限或app.buttons中的权限
//     console.log(app.buttons, '---------------')
//     if (permissionsFromStorage) {
//       hasPerm = checkPermission(requiredPerms, permissionsFromStorage);
//     } else if (app.buttons) {
//       hasPerm = checkPermission(requiredPerms, app.buttons);
//       console.log("hasPerm",hasPerm)
//     }
//     // 如果没有权限，移除元素
//     if (!hasPerm) {
//       console.log("进来了2234")
//       el.parentNode && el.parentNode.removeChild(el);
//     }
//   },
// };
const vFocus: Directive = {
  mounted(el: HTMLElement) {
    (el.children[0].children[0] as any).focus();
  },
};
export { vHasPerm, vFocus };
