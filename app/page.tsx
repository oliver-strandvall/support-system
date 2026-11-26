import { db } from "@/db";
import { users } from "@/db/schema";
import { Button } from "@/components/ui/button"
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default async function Home() {

  return (
    <div className="flex flex-col flex-1 items-center mb-5">
      <Card className="mx-auto w-full max-w-sm mt-5">
        <CardHeader>
          <h1>IT Support System</h1>
        </CardHeader>
        <CardDescription className="ml-4 mr-4">
          <p>The ultimate IT support system designed to Help With all types of IT related issues or questions</p>
        </CardDescription>
        <CardContent>
          <Link href="/tickets">
            <Button className="w-full mt-5 cursor-pointer">Show tickets</Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}