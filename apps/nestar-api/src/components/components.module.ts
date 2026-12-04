import { Module } from '@nestjs/common'; //@ts-ignore
import { MemberModule } from './member/member.module'; //@ts-ignore
import { PropertyModule } from './property/property.module';
import { AuthModule } from './auth/auth.module';
import { CommentModule } from './comment/comment.module';
import { LikeModule } from './like/like.module';
import { ViewModule } from './view/view.module';
import { FollowModule } from './follow/follow.module';
import { BoardArticleModule } from './board-article/board-article.module';

@Module({
	imports: [
		MemberModule,
		 PropertyModule, 
		 AuthModule,
		  CommentModule,
		  LikeModule,
		   ViewModule,
		    FollowModule, 
			BoardArticleModule
		],
})
export class ComponentsModule {}