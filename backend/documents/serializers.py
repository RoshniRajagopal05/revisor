
from rest_framework import serializers

from .models import Document
from .services import extract_text, clean_content


class DocumentSerializer(serializers.ModelSerializer):

    class Meta:
        model = Document
        fields = [
            "id",
            "title",
            "category",
            "original_content",
            "cleaned_content",
            "source_type",
            "uploaded_file",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "original_content",
            "cleaned_content",
            "created_at",
            "updated_at",
        ]

    def validate(self, data):
        source_type = data.get("source_type")
        uploaded_file = data.get("uploaded_file")

        if source_type == "paste":
            content = self.initial_data.get("content", "")

            if not content or not content.strip():
                raise serializers.ValidationError({
                    "content": "Please provide document content."
                })

        elif source_type == "upload":
            if not uploaded_file:
                raise serializers.ValidationError({
                    "uploaded_file": "Please upload a PDF or TXT file."
                })

            allowed_extensions = [".pdf", ".txt"]
            extension = uploaded_file.name.lower().rsplit(".", 1)[-1]

            if f".{extension}" not in allowed_extensions:
                raise serializers.ValidationError({
                    "uploaded_file": "Only PDF and TXT files are supported."
                })

        else:
            raise serializers.ValidationError({
                "source_type": "Choose either paste or upload."
            })

        return data

    def create(self, validated_data):
        source_type = validated_data["source_type"]

        if source_type == "paste":
            original_content = self.initial_data.get("content", "")
        else:
            uploaded_file = validated_data["uploaded_file"]
            original_content = extract_text(uploaded_file)

        if not original_content.strip():
            raise serializers.ValidationError({
                "content": "No readable text was found in the document."
            })

        cleaned_content = clean_content(original_content)

        validated_data.pop("uploaded_file", None) if source_type == "paste" else None

        return Document.objects.create(
            **validated_data,
            original_content=original_content,
            cleaned_content=cleaned_content
        )
