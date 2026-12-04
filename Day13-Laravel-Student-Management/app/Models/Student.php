<?php

namespace App\Models;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Model;

class Student extends Model
{
    protected $fillable = [
        'name',
        'email',
        'course',
    ];

    public function marks(): HasMany
{
    return $this->hasMany(StudentMark::class);
}
    }
