import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const PersonalDetails = ({ form }) => {
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Personal Details</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Profile Photo Upload */}
        <div className="flex items-center gap-4 mb-4">
          <div className="shrink-0">
            {form.watch('personalInfo.photo') ? (
              <img
                src={form.watch('personalInfo.photo')}
                alt="Profile"
                className="h-16 w-16 object-cover rounded-full border"
              />
            ) : (
              <div className="h-16 w-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 text-xs border border-dashed border-slate-300">
                No Photo
              </div>
            )}
          </div>
          <div className="w-full">
            <Label htmlFor="photo">Profile Photo</Label>
            <Input
              id="photo"
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onloadend = () => {
                    form.setValue('personalInfo.photo', reader.result);
                  };
                  reader.readAsDataURL(file);
                }
              }}
              className="mt-1"
            />
            <p className="text-[10px] text-slate-500 mt-1">
              Recommended: Square JPG/PNG, max 1MB.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="fullName">Full Name</Label>
            <Input
              id="fullName"
              {...register('personalInfo.fullName')}
              placeholder="John Doe"
            />
            {errors.personalInfo?.fullName && (
              <p className="text-red-500 text-xs">
                {errors.personalInfo.fullName.message}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              {...register('personalInfo.email')}
              placeholder="john@example.com"
            />
            {errors.personalInfo?.email && (
              <p className="text-red-500 text-xs">
                {errors.personalInfo.email.message}
              </p>
            )}
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            {...register('personalInfo.phone')}
            placeholder="+1 234 567 890"
          />
          {errors.personalInfo?.phone && (
            <p className="text-red-500 text-xs">
              {errors.personalInfo.phone.message}
            </p>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="linkedin">LinkedIn URL</Label>
            <Input
              id="linkedin"
              {...register('personalInfo.linkedin')}
              placeholder="https://linkedin.com/in/yourprofile"
            />
            {errors.personalInfo?.linkedin && (
              <p className="text-red-500 text-xs">
                {errors.personalInfo.linkedin.message}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="github">GitHub URL</Label>
            <Input
              id="github"
              {...register('personalInfo.github')}
              placeholder="https://github.com/yourusername"
            />
            {errors.personalInfo?.github && (
              <p className="text-red-500 text-xs">
                {errors.personalInfo.github.message}
              </p>
            )}
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="summary">Professional Summary</Label>
          <Textarea
            id="summary"
            {...register('personalInfo.summary')}
            placeholder="Briefly describe your professional background..."
          />
        </div>
      </CardContent>
    </Card>
  );
};
