import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function LoginForm() {
  return (
    <div className="w-100 border border-gray-800 p-5 rounded-xl">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="fieldgroup-name">Name</FieldLabel>
          <Input id="fieldgroup-name" placeholder="Jordan Lee" />
        </Field>
        <Field>
          <FieldLabel htmlFor="fieldgroup-email">Email</FieldLabel>
          <Input
            id="fieldgroup-email"
            type="email"
            placeholder="name@example.com"
          />
          <FieldDescription>
            Your data will be stored in our database
          </FieldDescription>
        </Field>
        <Field orientation="horizontal">
          <Button type="submit" className="cursor-pointer">Submit</Button>
        </Field>
      </FieldGroup>
    </div>
  )
}
