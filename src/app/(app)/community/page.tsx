import Image from 'next/image';
import { communityPosts, users } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { Heart, MessageSquare } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function CommunityPage() {
  const currentUser = users[0];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-start gap-4">
            <Avatar>
              <AvatarImage src={currentUser.avatar} />
              <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="w-full">
              <Textarea placeholder={`Apa yang Anda pikirkan, ${currentUser.name}?`} />
            </div>
          </div>
        </CardHeader>
        <CardFooter className="flex justify-end">
          <Button>Posting</Button>
        </CardFooter>
      </Card>

      {communityPosts.map((post) => (
        <Card key={post.id}>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage src={post.user.avatar} />
                <AvatarFallback>{post.user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{post.user.name}</p>
                <p className="text-xs text-muted-foreground">
                  {new Date(post.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <h3 className="text-lg font-semibold mb-2 font-headline">{post.title}</h3>
            <p className="text-muted-foreground">{post.content}</p>
          </CardContent>
          <CardFooter className="flex gap-4">
            <Button variant="ghost" size="sm" className="flex items-center gap-2">
              <Heart className="w-4 h-4" />
              Suka
            </Button>
            <Button variant="ghost" size="sm" className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Komentar
            </Button>
          </CardFooter>

          <Separator className="my-0"/>

          <div className="p-6 space-y-4">
            {post.comments.map((comment) => (
              <div key={comment.id} className="flex items-start gap-3">
                <Avatar className="w-8 h-8">
                  <AvatarImage src={comment.user.avatar} />
                  <AvatarFallback>{comment.user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="bg-secondary rounded-lg px-3 py-2 text-sm w-full">
                  <p className="font-semibold">{comment.user.name}</p>
                  <p className="text-muted-foreground">{comment.content}</p>
                </div>
              </div>
            ))}
             <div className="flex items-start gap-3 pt-4">
                <Avatar className="w-8 h-8">
                    <AvatarImage src={currentUser.avatar} />
                    <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <Textarea placeholder="Tulis komentar..." className="text-sm" />
             </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
