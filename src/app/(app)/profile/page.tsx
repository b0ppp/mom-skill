import { users } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

export default function ProfilePage() {
  const user = users[0];

  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Profil Saya</CardTitle>
          <CardDescription>
            Kelola informasi profil Anda untuk meningkatkan peluang.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="flex items-center gap-6">
            <Avatar className="w-24 h-24">
              <AvatarImage src={user.avatar} />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="space-y-2">
              <Button>Ubah Foto</Button>
              <p className="text-xs text-muted-foreground">JPG, GIF atau PNG. Ukuran maks 800K.</p>
            </div>
          </div>
          
          <Separator />

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name">Nama Lengkap</Label>
              <Input id="name" defaultValue={user.name} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue={user.email} />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio">Bio Singkat</Label>
            <Textarea id="bio" defaultValue={user.bio} rows={4} />
          </div>

          <div className="space-y-4">
            <div>
              <Label>Keahlian Anda</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {user.skills.map(skill => <Badge key={skill}>{skill}</Badge>)}
              </div>
              <Input placeholder="Tambahkan keahlian baru..." className="mt-2" />
            </div>
            <div>
              <Label>Minat Anda</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {user.interests.map(interest => <Badge variant="secondary" key={interest}>{interest}</Badge>)}
              </div>
               <Input placeholder="Tambahkan minat baru..." className="mt-2" />
            </div>
          </div>
          
          <Separator />

          <div className="text-right">
            <Button>Simpan Perubahan</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
