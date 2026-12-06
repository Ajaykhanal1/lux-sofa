<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CmsDocument extends Model
{
    protected $fillable = ['key', 'draft', 'published', 'published_at'];

    /** @return array<string, string> */
    protected function casts(): array
    {
        return [
            'draft' => 'array',
            'published' => 'array',
            'published_at' => 'datetime',
        ];
    }
}
