import { BadRequestException, Injectable } from '@nestjs/common';
import { Model, ObjectId } from 'mongoose';
import { Like, MeLiked } from '../../libs/dto/like/like.js';
import { InjectModel } from '@nestjs/mongoose';
import { LikeInput } from '../../libs/dto/like/like.input.js';
import { T } from '../../libs/types/common.js';
import { Message } from '../../libs/enums/common.enum.js';
import { OrdinaryInquiry } from '../../libs/dto/property/property.input.js';
import { Properties } from '../../libs/dto/property/property.js';
import { LikeGroup } from '../../libs/enums/like.enum.js';
import { lookupFavorite } from '../../libs/config.js';

@Injectable()
export class LikeService {
	constructor(@InjectModel('Like') private readonly LikeModel: Model<Like>) {}

	public async toggleLike(input: LikeInput): Promise<number> {
		const search: T = { memberId: input.memberId, likeRefId: input.likeRefId },
			exist = await this.LikeModel.findOne(search).exec();
		let modifier = 1;

		if (exist) {
			await this.LikeModel.findOneAndDelete(search).exec();
			modifier = -1;
		} else {
			try {
				await this.LikeModel.create(input);
			} catch {
				// @ts-ignore
				console.log('ERROR, Service.model:', err.message);
				throw new BadRequestException(Message.CREATE_FAILED);
			}
		}
		console.log(` -- Like Modifier ${modifier} --`);
		return modifier;
	}

	public async checkLikeExistence(input: LikeInput): Promise<MeLiked[]> {
		const { memberId, likeRefId } = input;
		const result = await this.LikeModel.findOne({ memberId: memberId, likeRefId: likeRefId }).exec();
		return result ? [{ memberId: memberId, likeRefId: likeRefId, myFavorite: true }] : [];
	}

	public async getFavoriteProperties(memberId: ObjectId, input: OrdinaryInquiry): Promise<Properties> {
		const { page, limit } = input;
		const match: T = { likeGroup: LikeGroup.PROPERTY, memberId: memberId };

		const data: T = await this.LikeModel.aggregate([
			{ $match: match },
			{ $sort: { updatedAt: -1 } },
			{
				$lookup: {
					from: 'properties',
					localField: 'likeRefId',
					foreignField: '_id',
					as: 'favoriteProperty',
				},
			},
			{ $unwind: '$favoriteProperty' },
			{
				$facet: {
					list: [
						{ $skip: (page - 1) * limit },
						{ $limit: limit }, //
						lookupFavorite,
						{ $unwind: '$favoriteProperty.memberData' },
					],
					metaCounter: [{ $count: 'total' }],
				},
			},
		]).exec();

		const result: Properties = { list: [], metaCounter: data[0].metaCounter };
		result.list = data[0].list.map((ele: any) => ele.favoriteProperty);
		console.log('result', result);
		return result;
	}
}