import { InternalServerErrorException } from '@nestjs/common';
import { Mutation, Query, Resolver } from '@nestjs/graphql';
import { MemberService } from './member.service';

@Resolver()
export class MemberResolver {
	constructor(private readonly memberService: MemberService) {}

	@Mutation(() => String)
	public async signup(): Promise<string> {
		try {
			console.log('Mutation: signup');
			return await this.memberService.signup();
		} catch (err) {
			console.log('Error, signup:', err);
			throw new InternalServerErrorException('Signup failed');
		}
	}

	@Mutation(() => String)
	public async login(): Promise<string> {
		try {
			console.log('Mutation: login');
			return await this.memberService.login();
		} catch (err) {
			console.log('Error, login:', err);
			throw new InternalServerErrorException('Login failed');
		}
	}

	@Mutation(() => String)
	public async updateMember(): Promise<string> {
		console.log('Mutation updateMember');
		return this.memberService.updateMember();
	}

	@Query(() => String)
	public async getMember(): Promise<string> {
		console.log('Query getMember');
		return this.memberService.getMember();
	}
}
