import { getAuthButton } from '@/api/auth';
import {onBeforeMount, onMounted, ref} from "vue";

export function useGetAllButtons(menuId: string) {
    onBeforeMount(()=>{
        getAllButtons(menuId);
    })
    const authBtns = ref<any[]>([]);
    const getAllButtons = async (menuId) =>{
        const res:any = await getAuthButton({menuId});
        authBtns.value = res?.data;
    }
    return { authBtns, getAllButtons };
}
