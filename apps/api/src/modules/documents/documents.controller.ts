import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiBody, ApiTags } from "@nestjs/swagger";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { DocumentsService } from "./documents.service";

class CreateDocumentDto {
  type!: string;
  fileKey!: string;
  fileName!: string;
  mimeType!: string;
  sizeBytes!: number;
  issueDate?: string;
  expiryDate?: string;
  isCurrent?: boolean;
}

class UpdateDocumentDto {
  type?: string;
  issueDate?: string;
  expiryDate?: string;
  isCurrent?: boolean;
}

@Controller()
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
@ApiTags("documents")
export class DocumentsController {
  constructor(private readonly documents: DocumentsService) {}

  @Post("locals/:id/documents")
  @ApiBody({ type: CreateDocumentDto })
  create(@Req() req: any, @Param("id") localId: string, @Body() body: CreateDocumentDto) {
    return this.documents.create(req.user.userId, localId, body);
  }

  @Get("documents/:id")
  get(@Req() req: any, @Param("id") id: string) {
    return this.documents.get(req.user.userId, id);
  }

  @Patch("documents/:id")
  @ApiBody({ type: UpdateDocumentDto })
  update(@Req() req: any, @Param("id") id: string, @Body() body: UpdateDocumentDto) {
    return this.documents.update(req.user.userId, id, body);
  }

  @Delete("documents/:id")
  remove(@Req() req: any, @Param("id") id: string) {
    return this.documents.remove(req.user.userId, id);
  }

  @Get("documents/:id/download")
  download(@Req() req: any, @Param("id") id: string) {
    return this.documents.getDownloadUrl(req.user.userId, id);
  }
}
