export type MemberStatus = 'ACTIVE' | 'INACTIVE';

export interface Member {
    id: number;
    name: string;
    father_name: string;
    address: string;
    phone: string;
    joined_date: string;
    seat_no: number;
    status: MemberStatus;
}

export interface MemberState {
    list: Member[];
    isLoading: boolean;
    isSuccess: boolean;
}

export type AuthAction = "memberAdd" | "memberEdit" | "memberDelete" | "memberList";
