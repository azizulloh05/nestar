import { Injectable } from '@nestjs/common';

@Injectable()
export class MemberService {
    public async signup(): Promise<string> {
        return 'signup executed successfully';
    }

    public async login(): Promise<string> {
        return 'login executed successfully';
    }

    public async updateMember(): Promise<string> {
        return 'updateMember executed successfully';
    }

    public async getMember(): Promise<string> {
        return 'getMember executed successfully';
    }
}

