CREATE TYPE oauth."userRole" AS ENUM ('creator', 'user');
CREATE TYPE store."productType" AS ENUM ('calendar', 'course', 'chat', 'qa', 'content');
CREATE TYPE payments."paymentStatus" AS ENUM ('pending', 'processing', 'completed', 'failed', 'refunded');
